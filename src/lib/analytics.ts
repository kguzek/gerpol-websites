type UnavailableAction = "contact-form" | "attachment-upload";

declare global {
  interface Window {
    umami?: { track: (event: string) => Promise<unknown> | undefined };
  }
}

export function trackUnavailable(action: UnavailableAction) {
  const send = () => {
    void Promise.resolve()
      .then(() => window.umami?.track(`${action}-unavailable`))
      .catch(() => undefined);
  };

  if (window.umami) {
    send();
  } else {
    document.getElementById("umami")?.addEventListener("load", send, { once: true });
  }
}
