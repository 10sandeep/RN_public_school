"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "./Icon";

/** Sideways row of cards: swipe, use the arrow buttons, or the arrow keys. */
export function CardRow({
  label,
  itemName,
  children,
}: {
  label: string;
  /** Used in button names, e.g. "Next photo" */
  itemName: string;
  children: ReactNode;
}) {
  const rowRef = useRef<HTMLUListElement>(null);

  const move = (direction: 1 | -1) => {
    const row = rowRef.current;
    const card = row?.firstElementChild;
    if (!row || !card) return;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    row.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  };

  const arrow =
    "absolute top-[calc(50%-60px)] z-2 grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink shadow-float hover:bg-butter";

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`Previous ${itemName}`}
        onClick={() => move(-1)}
        className={`${arrow} -left-2 xl:-left-5.5`}
      >
        <Icon name="left" />
      </button>
      <ul
        ref={rowRef}
        tabIndex={0}
        aria-label={label}
        onKeyDown={onKeyDown}
        className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pt-1.5 pb-7.5 sm:gap-6"
      >
        {children}
      </ul>
      <button
        type="button"
        aria-label={`Next ${itemName}`}
        onClick={() => move(1)}
        className={`${arrow} -right-2 xl:-right-5.5`}
      >
        <Icon name="right" />
      </button>
    </div>
  );
}
