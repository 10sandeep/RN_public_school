"use client";

import { useState } from "react";
import type { Notice } from "@/content/school";
import { formatDate } from "@/lib/format";
import { Icon } from "./Icon";

/** Moving line of notices. Stops on hover, on Pause, and for reduced motion. */
export function NoticeTicker({ notices }: { notices: Notice[] }) {
  const [paused, setPaused] = useState(false);
  const control =
    "flex min-w-11 cursor-pointer items-center justify-center border-l border-white/15 bg-white/9 px-4 text-sm font-semibold hover:bg-white/18";

  // The second copy fills the gap so the loop has no visible seam.
  const list = (isCopy: boolean) => (
    <ul
      aria-hidden={isCopy || undefined}
      className={`flex shrink-0 animate-ticker gap-11 pr-11 group-hover:[animation-play-state:paused] motion-reduce:animate-none ${
        isCopy ? "motion-reduce:hidden" : ""
      } ${paused ? "[animation-play-state:paused]" : ""}`}
    >
      {notices.map((notice) => (
        <li
          key={notice.date + notice.title}
          className="text-[15px] whitespace-nowrap"
        >
          <time dateTime={notice.date} className="mr-2.5 font-bold text-sun">
            {formatDate(notice.date)}
          </time>
          {notice.title}
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label="Latest notices"
      className="grid min-h-12 grid-cols-[auto_1fr_auto] bg-midnight text-white"
    >
      <p className="flex items-center gap-2.5 bg-sun pr-6 pl-4 text-sm font-bold text-ink [clip-path:polygon(0_0,100%_0,calc(100%-14px)_100%,0_100%)] sm:pr-7.5 sm:pl-[max(1.8vw,16px)] sm:text-[15px]">
        <Icon name="horn" className="size-4.75 max-sm:hidden" />
        Latest notices
      </p>
      <div className="group flex min-w-0 items-center overflow-hidden motion-reduce:overflow-x-auto">
        {list(false)}
        {list(true)}
      </div>
      <div className="flex">
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play moving notices" : "Pause moving notices"}
          className={`${control} motion-reduce:hidden`}
        >
          {paused ? "Play" : "Pause"}
        </button>
        <a href="#notices" className={`${control} max-sm:hidden`}>
          View all
        </a>
      </div>
    </section>
  );
}
