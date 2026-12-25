"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const thisYear = () => new Date().getFullYear();

/** Correct in the visitor's browser even if the site was built last year. */
export function CurrentYear({ builtIn }: { builtIn: number }) {
  return <>{useSyncExternalStore(subscribe, thisYear, () => builtIn)}</>;
}
