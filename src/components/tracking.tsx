import type { ComponentProps } from "react";
import { lazy, Suspense, useEffect, useSyncExternalStore } from "react";

const getWindow = () => window as unknown as Window & { dataLayer: unknown[] };
const gtag = (...args: unknown[]) => getWindow().dataLayer.push(args);

function Tracking() {
  useEffect(() => {
    getWindow().dataLayer ??= [];
    gtag("js", new Date());
    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
    gtag("config", "AW-17097839594");
    const analytics = document.createElement("script");
    analytics.src = "https://scripts.simpleanalyticscdn.com/latest.js";
    analytics.dataset.collectDnt = "true";

    const ads = document.createElement("script");
    ads.src = "https://www.googletagmanager.com/gtag/js?id=AW-17097839594";
    document.head.append(analytics, ads);
    return () => {
      analytics.remove();
      ads.remove();
    };
  }, []);

  return null;
}

const grantConsent = (key: string) => gtag("consent", "update", { [key]: "granted" });

function acceptAnalyticsCookies() {
  grantConsent("analytics_storage");
}

function acceptAdvertisingCookies() {
  grantConsent("ad_storage");
  grantConsent("ad_user_data");
  grantConsent("ad_personalization");
}

const CookieManager = lazy(() =>
  import("react-cookie-manager").then(({ CookieManager }) => ({
    default: CookieManager,
  })),
);
const subscribe = () => () => {};

export function AnalyticsProvider({
  children,
  ...props
}: ComponentProps<typeof CookieManager>) {
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return (
    <>
      {children}
      {isHydrated && (
        <Suspense fallback={null}>
          <CookieManager
            onAccept={() => {
              acceptAnalyticsCookies();
              acceptAdvertisingCookies();
            }}
            onManage={(preferences) => {
              if (preferences?.Analytics) acceptAnalyticsCookies();
              if (preferences?.Advertising) acceptAdvertisingCookies();
            }}
            {...props}
          >
            <Tracking />
          </CookieManager>
        </Suspense>
      )}
    </>
  );
}
