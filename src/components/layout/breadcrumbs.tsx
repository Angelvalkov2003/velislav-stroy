import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";

type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <>
      <nav aria-label="Навигационна пътека">
        <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-white/60" : "text-muted"}`}>
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={`font-semibold ${dark ? "text-white" : "text-ink"}`}>
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.path} className={`transition-colors ${dark ? "hover:text-white" : "hover:text-ink"}`}>
                      {item.name}
                    </Link>
                    <ChevronRight className="size-3.5" aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items.filter((item) => !item.path.includes("#")))} />
    </>
  );
}
