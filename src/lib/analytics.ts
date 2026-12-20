export const UMAMI_SCRIPT_ID = "umami-tracker";

type UnavailableAction = "contact-form" | "attachment-upload";
type Track = (
  event: string,
  data: { attachmentCount: number },
) => Promise<unknown> | undefined;

declare global {
  interface Window {
    umami?: { track: Track };
  }
}

function getTracker() {
  try {
    const analytics = window.umami;
    const track = analytics?.track;
    return typeof track === "function" ? track.bind(analytics) : undefined;
  } catch {
    return undefined;
  }
}

export function trackUnavailable(action: UnavailableAction, attachmentCount: number) {
  const send = (track = getTracker()) => {
    void Promise.resolve()
      .then(() => track?.(`${action}-unavailable`, { attachmentCount }))
      .catch(() => undefined);
  };

  const track = getTracker();
  if (track) {
    send(track);
  } else {
    document
      .getElementById(UMAMI_SCRIPT_ID)
      ?.addEventListener("load", () => send(), { once: true });
  }
}
