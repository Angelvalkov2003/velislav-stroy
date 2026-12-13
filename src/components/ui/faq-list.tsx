import { Plus } from "lucide-react";

import type { Faq } from "@/lib/services";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group border-b border-line">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-left text-lg font-bold tracking-tight text-ink transition-colors hover:text-brand-deep sm:text-xl">
            <span>{faq.question}</span>
            <Plus
              className="mt-1 size-5 shrink-0 text-brand-deep transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p className="max-w-2xl pr-10 pb-7 leading-relaxed text-ink-soft">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
