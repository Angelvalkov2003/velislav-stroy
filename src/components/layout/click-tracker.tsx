"use client";

import { useEffect } from "react";

import { trackEvent, type TrackEventName } from "@/lib/analytics";

export function ClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!target) return;
      trackEvent(target.dataset.track as TrackEventName, {
        location: target.dataset.trackLocation,
        path: window.location.pathname,
      });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
