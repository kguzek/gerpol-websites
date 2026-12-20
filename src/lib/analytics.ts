type UnavailableAction = "contact-form" | "attachment-upload";

declare global {
  interface Window {
    umami?: { track: (event: string) => Promise<unknown> | undefined };
  }
}

export function trackUnavailable(action: UnavailableAction) {
  void window.umami?.track(`${action}-unavailable`)?.catch(() => undefined);
}
