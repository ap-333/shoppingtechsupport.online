"use client";

import { useState } from "react";
import { faqItems } from "@/content/faq";
import { matchesQuery } from "@/lib/search";
import { AccordionItem } from "./accordion-item";
import { SearchField } from "./search-field";

export function FaqSearch() {
  const [query, setQuery] = useState("");
  const results = faqItems.filter((item) =>
    matchesQuery(query, `${item.question} ${item.answer}`),
  );

  return (
    <div>
      <SearchField
        id="faq-search"
        label="Search the questions"
        placeholder="Try “refund” or “password”"
        value={query}
        onChange={setQuery}
      />
      <p role="status" className="mt-4 text-[0.9375rem] text-muted">
        {results.length === 1 ? "1 question" : `${results.length} questions`}
        {query.trim() && ` matching “${query.trim()}”`}
      </p>
      {results.length > 0 ? (
        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-card">
          {results.map((item) => (
            <AccordionItem key={item.question} title={item.question}>
              <p>{item.answer}</p>
            </AccordionItem>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-line bg-card p-6">
          <p>No questions match. Try a single word, such as “order”.</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="text-link mt-3 min-h-11 font-semibold"
          >
            Show all questions
          </button>
        </div>
      )}
    </div>
  );
}
