type UnavailableAction = "contact-form" | "attachment-upload";

declare global {
  interface Window {
    umami?: {
      track: (
        event: string,
        data: { attachmentCount: number },
      ) => Promise<unknown> | undefined;
    };
  }
}

export function trackUnavailable(action: UnavailableAction, attachmentCount: number) {
  const send = () => {
    void Promise.resolve()
      .then(() => window.umami?.track(`${action}-unavailable`, { attachmentCount }))
      .catch(() => undefined);
  };

  if (window.umami) {
    send();
  } else {
    document.getElementById("umami")?.addEventListener("load", send, { once: true });
  }
}
