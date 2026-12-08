"use client";

import { useEffect } from "react";
import { recordTouch } from "@/lib/attribution";

/** Stores the first-ever and current-session entry page, referrer host and UTM tags. Renders nothing. */
export function AttributionTracker() {
  useEffect(() => {
    recordTouch();
  }, []);
  return null;
}
