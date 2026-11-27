"use client";

import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";

type TOCItem = { id: string; label: string };

export function PrivacyTOC({ items }: { items: TOCItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const list = (
    <ul className="space-y-1">
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`group flex items-start gap-1.5 rounded-lg px-3 py-2 text-[13px] leading-snug transition-colors ${
                isActive
                  ? "bg-[#1A4FAD]/8 font-semibold text-[#1A4FAD]"
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#1A4FAD]"
              }`}
            >
              <ChevronRight
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 transition-transform ${
                  isActive ? "translate-x-0 text-[#00C8E8]" : "-translate-x-0.5 text-gray-300 group-hover:text-[#00C8E8]"
                }`}
              />
              <span>{item.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <details className="lg:hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-lg shadow-black/5">
        <summary className="cursor-pointer list-none text-sm font-bold text-[#1A4FAD]">
          On this page
        </summary>
        <div className="mt-3 border-t border-gray-100 pt-3">{list}</div>
      </details>

      <nav
        aria-label="Privacy policy contents"
        className="hidden lg:block sticky top-24 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl shadow-black/5"
      >
        <p className="px-3 pb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-gray-400">
          On this page
        </p>
        {list}
        <div className="mt-4 border-t border-gray-100 px-3 pt-4">
          <a
            href="#contact-us"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A4FAD] hover:text-[#B07820] transition-colors"
          >
            Questions? Contact us
            <ChevronRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>
    </>
  );
}
