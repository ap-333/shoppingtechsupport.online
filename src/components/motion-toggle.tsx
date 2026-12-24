"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";

const KEY = "sts-motion";
const EVENT = "sts-motion-change";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

let paused: boolean | undefined;
function isPaused() {
  if (paused === undefined) {
    try {
      paused = localStorage.getItem(KEY) === "off";
    } catch {
      paused = false;
    }
  }
  return paused;
}

/** Lets anyone stop the illustrations, whatever their system setting. */
export function MotionToggle() {
  const off = useSyncExternalStore(subscribe, isPaused, () => false);

  useEffect(() => {
    document.documentElement.dataset.motion = off ? "off" : "on";
  }, [off]);

  function toggle() {
    paused = !off;
    try {
      localStorage.setItem(KEY, paused ? "off" : "on");
    } catch {
      // Storage is blocked: the choice lasts until the page is reloaded.
    }
    window.dispatchEvent(new Event(EVENT));
  }

  const Icon = off ? Play : Pause;
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-control px-4 text-ink hover:border-ink motion-reduce:hidden"
    >
      <Icon aria-hidden="true" className="size-4" />
      {off ? "Play animations" : "Pause animations"}
    </button>
  );
}
