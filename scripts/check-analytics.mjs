import assert from "node:assert/strict";
import { afterEach, test } from "node:test";

import { trackUnavailable } from "../src/lib/analytics.ts";

const nextTurn = () => new Promise((resolve) => setImmediate(resolve));

function setup(track, script) {
  globalThis.window = { umami: track === undefined ? undefined : { track } };
  globalThis.document = {
    getElementById: (id) => (id === "umami" ? script : null),
  };
}

afterEach(() => {
  delete globalThis.window;
  delete globalThis.document;
});

test("announces both actions with only the attachment count", async () => {
  const events = [];
  setup((...event) => events.push(event));
  trackUnavailable("contact-form", 0);
  trackUnavailable("contact-form", 2);
  trackUnavailable("attachment-upload", 2);
  await nextTurn();

  assert.deepEqual(events, [
    ["contact-form-unavailable", { attachmentCount: 0 }],
    ["contact-form-unavailable", { attachmentCount: 2 }],
    ["attachment-upload-unavailable", { attachmentCount: 2 }],
  ]);
});

for (const [description, track] of [
  ["missing", undefined],
  ["malformed", "not a tracking function"],
  [
    "throws synchronously",
    () => {
      throw new Error("blocked");
    },
  ],
  ["rejects asynchronously", () => Promise.reject(new Error("blocked"))],
]) {
  test(`submission is unaffected when analytics is ${description}`, async () => {
    setup(track);
    assert.doesNotThrow(() => trackUnavailable("contact-form", 0));
    await nextTurn();
  });
}

test("a late-loaded tracker receives every queued attempt once", async () => {
  const script = new EventTarget();
  setup(undefined, script);
  trackUnavailable("contact-form", 2);
  trackUnavailable("attachment-upload", 2);

  const events = [];
  window.umami = {
    track(...event) {
      assert.equal(this, window.umami);
      events.push(event);
    },
  };
  script.dispatchEvent(new Event("load"));
  script.dispatchEvent(new Event("load"));
  await nextTurn();

  assert.deepEqual(events, [
    ["contact-form-unavailable", { attachmentCount: 2 }],
    ["attachment-upload-unavailable", { attachmentCount: 2 }],
  ]);
});
