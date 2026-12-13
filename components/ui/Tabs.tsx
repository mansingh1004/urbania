"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export interface Tab {
  label: string;
  content: ReactNode;
}

interface TabsProps {
  /** Names the tab list for screen readers. */
  label: string;
  tabs: Tab[];
}

/**
 * Every panel is in the HTML, so search engines and visitors without
 * JavaScript get the whole description. See the noscript rule in the layout.
 */
export function Tabs({ label, tabs }: TabsProps) {
  const id = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function select(index: number) {
    setActive(index);
    const list = listRef.current;
    const tab = list?.children[index];
    if (!list || !(tab instanceof HTMLElement)) return;
    tab.focus({ preventScroll: true });
    // Centre the chosen tab when the list is wider than the screen.
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }

  function handleKeyDown(event: KeyboardEvent) {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
  }

  return (
    <div>
      <div
        ref={listRef}
        role="tablist"
        aria-label={label}
        onKeyDown={handleKeyDown}
        className="relative flex gap-7 overflow-x-auto border-b border-midnight/15 [scrollbar-width:none] max-sm:-mx-5 max-sm:px-5 [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((tab, index) => {
          const selected = index === active;
          return (
            <button
              key={tab.label}
              type="button"
              role="tab"
              id={`${id}-tab${index}`}
              aria-selected={selected}
              aria-controls={`${id}-panel${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              className={`relative shrink-0 whitespace-nowrap py-4 font-semibold transition-colors duration-300 focus-visible:-outline-offset-2 ${
                selected ? "text-midnight" : "text-charcoal/75 hover:text-midnight"
              }`}
            >
              {tab.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[3px] origin-left rounded-full bg-gold transition-transform duration-400 ease-luxe ${
                  selected ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel${index}`}
          aria-labelledby={`${id}-tab${index}`}
          hidden={index !== active}
          data-tab-panel
          className="pt-8 lg:pt-10"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
