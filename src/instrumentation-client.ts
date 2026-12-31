const apiKey = process.env.POSTHOG_API_KEY;

/**
 * Analytics load once the page has loaded and the browser has a free moment,
 * so they never hold up the first paint or the intro.
 */
function startAnalytics(key: string) {
  void import("posthog-js").then(({ posthog }) =>
    posthog.init(key, {
      api_host: "/sky-events",
      ui_host: "https://eu.posthog.com",
      defaults: "2026-05-30",
      capture_pageview: "history_change",
      capture_pageleave: true,
      person_profiles: "never",
      autocapture: false,
      disable_session_recording: true,
      disable_surveys: true,
      // Open any page with ?skip-analytics once per browser to keep your own
      // visits out of the numbers. PostHog remembers it there.
      loaded: (client) => {
        if (new URLSearchParams(location.search).has("skip-analytics")) {
          client.opt_out_capturing();
        }
      },
    }),
  );
}

if (process.env.NODE_ENV === "production" && apiKey) {
  const start = () => {
    // Safari has no requestIdleCallback.
    if ("requestIdleCallback" in window) {
      requestIdleCallback(() => startAnalytics(apiKey), { timeout: 3000 });
    } else {
      setTimeout(() => startAnalytics(apiKey), 1);
    }
  };

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}
