"use client";

import { useEffect, useRef, useState } from "react";
import { MENU, type MenuCategory, type MenuItem } from "@/lib/menu";
import { Reveal } from "./Reveal";
import { FilterBar } from "./FilterBar";

function PriceCluster({ item }: { item: MenuItem }) {
  if (item.options?.length) {
    return (
      <div className="flex shrink-0 gap-4 sm:gap-5">
        {item.options.map((o) => (
          <span key={o.label} className="whitespace-nowrap font-display text-accent">
            <span className="mr-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-text-muted">
              {o.label}
            </span>
            {o.price}
          </span>
        ))}
      </div>
    );
  }
  return (
    <span className="shrink-0 whitespace-nowrap font-display text-accent">
      {item.price}
    </span>
  );
}

function ItemRow({ item }: { item: MenuItem }) {
  const hasOptions = !!item.options?.length;
  return (
    <li className="border-b border-[var(--color-line)] py-3.5 last:border-b-0">
      <div className="flex items-baseline gap-1.5">
        <h4 className="font-display text-lg leading-snug text-text">
          {item.name}
        </h4>
        {/* dotted leader only when a single price sits opposite the name */}
        {!hasOptions && <span className="leader" aria-hidden="true" />}
        <div className={hasOptions ? "ml-auto pl-4" : ""}>
          <PriceCluster item={item} />
        </div>
      </div>
      {item.description && (
        <p className="mt-1 max-w-prose text-sm leading-relaxed text-text-muted">
          {item.description}
        </p>
      )}
    </li>
  );
}

function Category({ category }: { category: MenuCategory }) {
  return (
    <section id={category.id} className="scroll-mt-44 py-9 sm:py-11">
      <Reveal>
        <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-accent/30 pb-3">
          <h3 className="font-display text-2xl text-text sm:text-3xl">
            {category.title}
          </h3>
          {category.note && (
            <span className="shrink-0 text-xs uppercase tracking-[0.18em] text-text-muted">
              {category.note}
            </span>
          )}
        </div>

        {category.items && (
          <ul className="grid gap-x-12 md:grid-cols-2">
            {category.items.map((item) => (
              <ItemRow key={item.name} item={item} />
            ))}
          </ul>
        )}

        {category.subgroups && (
          <div className="space-y-8">
            {category.subgroups.map((sg) => (
              <div key={sg.title}>
                <h4 className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-accent">
                  {sg.title}
                </h4>
                <ul className="grid gap-x-12 md:grid-cols-2">
                  {sg.items.map((item) => (
                    <ItemRow key={item.name} item={item} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}

export function MenuView() {
  const [tab, setTab] = useState<"food" | "drinks">("food");
  const group = MENU.find((g) => g.id === tab)!;
  const [activeCat, setActiveCat] = useState(group.categories[0].id);
  // Suppress scroll-spy briefly during a programmatic jump to avoid flicker.
  const lock = useRef(false);

  // Scroll-spy: highlight the category currently under the sticky header.
  useEffect(() => {
    setActiveCat(group.categories[0].id);
    const els = group.categories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => !!el);

    const io = new IntersectionObserver(
      (entries) => {
        if (lock.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveCat(visible[0].target.id);
      },
      { rootMargin: "-184px 0px -62% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [group]);

  const jumpTo = (id: string) => {
    setActiveCat(id);
    const el = document.getElementById(id);
    if (!el) return;
    // Land the category just below the sticky nav + tabs + filter rail.
    const offset = 184;
    const targetY = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - offset,
    );
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lock.current = true;
    if (reduce) {
      window.scrollTo(0, targetY);
      lock.current = false;
      return;
    }
    const startY = window.scrollY;
    const change = targetY - startY;
    const t0 = Date.now();
    const dur = 460;
    const ease = (x: number) => 1 - Math.pow(1 - x, 3);
    const step = () => {
      const p = Math.min(1, (Date.now() - t0) / dur);
      window.scrollTo(0, startY + change * ease(p));
      if (p < 1) window.setTimeout(step, 16);
      else lock.current = false;
    };
    step();
  };

  return (
    <div>
      {/* Sticky tab + category navigation */}
      <div className="sticky top-[4.75rem] z-30 border-b border-[var(--color-line)] bg-bg/85 backdrop-blur-md edge-brass [--edge-inset:1.5rem]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div
            role="tablist"
            aria-label="Menu sections"
            className="flex justify-center gap-2 py-3"
          >
            {MENU.map((g) => (
              <button
                key={g.id}
                role="tab"
                type="button"
                aria-selected={tab === g.id}
                aria-controls={`panel-${g.id}`}
                id={`tab-${g.id}`}
                onClick={() => setTab(g.id)}
                className={`rounded-full px-7 py-2.5 text-sm font-semibold uppercase tracking-[0.18em] transition-all duration-300 ease-[var(--ease-out-soft)] ${
                  tab === g.id
                    ? "bg-accent text-bg shadow-[0_10px_30px_-14px_rgba(194,161,78,0.8)]"
                    : "text-text-muted hover:text-text"
                }`}
              >
                {g.title}
              </button>
            ))}
          </div>

          {/* Scrollable sub-category filter rail */}
          <div className="pb-3">
            <FilterBar
              ariaLabel={`${group.title} categories`}
              items={group.categories.map((c) => ({ id: c.id, label: c.title }))}
              activeId={activeCat}
              onSelect={jumpTo}
            />
          </div>
        </div>
      </div>

      {/* Active panel */}
      <div
        id={`panel-${group.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${group.id}`}
        className="mx-auto max-w-5xl px-5 sm:px-8"
      >
        <div className="divide-y divide-transparent">
          {group.categories.map((c) => (
            <Category key={c.id} category={c} />
          ))}
        </div>
      </div>
    </div>
  );
}
