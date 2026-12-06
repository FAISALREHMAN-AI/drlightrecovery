"use client";

import { useState } from "react";

export interface FaqItem {
  q: string;
  a: string;
}

export default function HomeFaq({ faqs }: { faqs: FaqItem[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openFaq === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border overflow-hidden transition-colors duration-200 ${
              isOpen
                ? "bg-neutral-900 border-yellow-500/30"
                : "bg-black border-neutral-800 hover:border-neutral-700"
            }`}
          >
            <button
              type="button"
              onClick={() => toggleFaq(idx)}
              aria-expanded={isOpen}
              className="w-full p-5 sm:p-6 text-left flex justify-between items-center gap-4"
            >
              <span
                className={`font-bold text-sm sm:text-base transition-colors ${
                  isOpen ? "text-yellow-400" : "text-white"
                }`}
              >
                {faq.q}
              </span>
              <span
                className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-colors duration-200 ${
                  isOpen
                    ? "bg-yellow-500 border-yellow-500 text-black"
                    : "bg-transparent border-neutral-700 text-yellow-500"
                }`}
              >
                <span className="font-bold text-base leading-none">
                  {isOpen ? "−" : "+"}
                </span>
              </span>
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-neutral-300 text-sm leading-relaxed border-t border-neutral-800 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
