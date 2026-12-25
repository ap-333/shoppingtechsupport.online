"use client";

import { useEffect, useState } from "react";
import {
  helpCategories,
  helpTopics,
  type HelpCategoryId,
  type HelpTopic,
} from "@/content/helpdesk";
import { matchesQuery } from "@/lib/search";
import { AccordionItem } from "./accordion-item";
import { SearchField } from "./search-field";

export function HelpdeskSearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<HelpCategoryId | "all">("all");

  // Open the topic named in the address, so other pages can link straight to it.
  useEffect(() => {
    const openLinkedTopic = () => {
      const topic = document.getElementById(window.location.hash.slice(1));
      if (topic instanceof HTMLDetailsElement) {
        topic.open = true;
        topic.scrollIntoView();
      }
    };
    openLinkedTopic();
    window.addEventListener("hashchange", openLinkedTopic);
    return () => window.removeEventListener("hashchange", openLinkedTopic);
  }, []);

  const results = (helpTopics as readonly HelpTopic[]).filter(
    (topic) =>
      (category === "all" || topic.category === category) &&
      matchesQuery(
        query,
        [topic.title, topic.keywords, topic.note ?? "", ...topic.steps].join(" "),
      ),
  );
  const groups = helpCategories
    .map((group) => ({
      ...group,
      topics: results.filter((topic) => topic.category === group.id),
    }))
    .filter((group) => group.topics.length > 0);

  const reset = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <div>
      <SearchField
        id="helpdesk-search"
        label="What do you need help with?"
        placeholder="Try “tracking” or “sign in”"
        value={query}
        onChange={setQuery}
      />
      <div role="group" aria-label="Filter by category" className="chip-row mt-4">
        {[{ id: "all" as const, label: "All topics" }, ...helpCategories].map(
          ({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              onClick={() => setCategory(id)}
              className="min-h-12 rounded-lg border border-control px-4 whitespace-nowrap text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink aria-pressed:border-accent aria-pressed:bg-elevated aria-pressed:text-ink"
            >
              {label}
            </button>
          ),
        )}
      </div>
      <p role="status" className="mt-6 text-[0.9375rem] text-muted">
        {results.length === 1 ? "1 topic" : `${results.length} topics`}
        {query.trim() && ` matching “${query.trim()}”`}
      </p>

      {groups.length === 0 && (
        <div className="mt-4 rounded-2xl border border-line bg-card p-6">
          <p>
            No topics match. Try a shorter word, or search every category.
          </p>
          <button
            type="button"
            onClick={reset}
            className="text-link mt-3 min-h-11 font-semibold"
          >
            Show all topics
          </button>
        </div>
      )}

      <div className="mt-5 space-y-9 md:space-y-12">
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`topics-${group.id}`}>
            <h2 id={`topics-${group.id}`} className="text-2xl">
              {group.label}
            </h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-card">
              {group.topics.map((topic) => (
                <AccordionItem key={topic.id} id={topic.id} title={topic.title}>
                  <ol className="list-decimal space-y-2.5 pl-5 marker:text-ink">
                    {topic.steps.map((step) => (
                      <li key={step} className="pl-1.5">
                        {step}
                      </li>
                    ))}
                  </ol>
                  {topic.note && (
                    <p className="mt-4 border-l-2 border-control pl-4 text-ink">
                      {topic.note}
                    </p>
                  )}
                </AccordionItem>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
