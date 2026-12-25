"use client";

import { useState } from "react";
import { Headset, Search, ShoppingBag, UserRound } from "lucide-react";
import { GrowingNumber } from "./growing-number";

const guides = [
  {
    id: "account",
    question: "Where are my settings?",
    tip: "Account settings usually sit behind your name or a person icon, near the top right.",
  },
  {
    id: "number",
    question: "Where's my order number?",
    tip: "It's normally at the top of the order page, and in your confirmation email.",
  },
  {
    id: "status",
    question: "What does “shipped” mean?",
    tip: "Usually that the package has been handed over, or soon will be. Delivery comes later.",
  },
  {
    id: "tracking",
    question: "Where's the tracking?",
    tip: "Open the order and look for a tracking link beside the delivery details.",
  },
] as const;

type GuideId = (typeof guides)[number]["id"];

/** Hero demo: pick a question and see where to look on a generic order page. */
export function ScreenGuide() {
  const [activeId, setActiveId] = useState<GuideId>("number");
  const active = guides.find((guide) => guide.id === activeId)!;

  const spot = (id: GuideId) =>
    `rounded-lg outline-2 outline-offset-4 transition-[outline-color,opacity] duration-200 ${
      id === activeId ? "outline-accent" : "opacity-75 outline-transparent"
    }`;

  return (
    <div>
      <div
        role="img"
        aria-label="Illustration of a generic online order page, with the relevant area outlined"
        className="overflow-hidden rounded-2xl border border-control/60 bg-card text-[0.8125rem] leading-tight select-none sm:text-sm"
      >
        <div className="flex items-center gap-1.5 border-b border-line bg-elevated px-4 py-3">
          <i className="size-2.5 rounded-full bg-control" />
          <i className="size-2.5 rounded-full bg-control" />
          <i className="size-2.5 rounded-full bg-control" />
          <span className="ml-3 flex-1 truncate rounded-md bg-canvas px-3 py-1.5 text-muted">
            Example order page
          </span>
        </div>

        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 sm:px-6">
          <ShoppingBag className="size-5 text-muted" />
          <span className="flex flex-1 items-center gap-2 rounded-md border border-line px-3 py-2 text-muted">
            <Search className="size-3.5" /> Search
          </span>
          <span className={`flex items-center gap-1.5 px-1 py-1 ${spot("account")}`}>
            <UserRound className="size-4" /> Account
          </span>
        </div>

        <div className="space-y-6 px-4 py-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-lg font-bold sm:text-xl">Your order</span>
            <span className={`px-1 py-0.5 ${spot("number")}`}>
              Order number <GrowingNumber className="font-semibold" />
            </span>
          </div>

          <div className={spot("status")}>
            <div className="grid grid-cols-4 gap-1.5">
              {["Placed", "Packed", "Shipped", "Delivered"].map((step, i) => (
                <span key={step}>
                  <i
                    className={`mb-2 block h-1.5 rounded-full ${i < 3 ? "bg-brand" : "bg-line"}`}
                  />
                  <span className={i === 2 ? "font-semibold" : "text-muted"}>
                    {step}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 border-t border-line pt-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-elevated text-muted">
              <ShoppingBag className="size-5" />
            </span>
            <span className="flex-1 space-y-2">
              <i className="block h-2.5 w-3/5 rounded-full bg-line" />
              <i className="block h-2.5 w-2/5 rounded-full bg-line" />
            </span>
            <span
              className={`px-2 py-1 font-semibold underline underline-offset-4 ${spot("tracking")}`}
            >
              Track package
            </span>
          </div>
        </div>

      </div>

      <div className="relative -mt-3 sm:mx-8 rounded-2xl border border-brand bg-elevated p-4 sm:p-5">
        <p aria-live="polite" className="flex min-h-13 gap-3 text-[0.9375rem] leading-snug">
          <Headset aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
          {active.tip}
        </p>
        <div role="group" aria-label="Choose an example question" className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {guides.map(({ id, question }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === activeId}
              onClick={() => setActiveId(id)}
              className="min-h-12 rounded-lg border border-control px-3 py-2 text-left text-sm leading-tight font-medium active:bg-card sm:min-h-11 text-muted transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
            >
              {question}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-muted">
        Example for illustration. Not a real store or order.
      </p>
    </div>
  );
}
