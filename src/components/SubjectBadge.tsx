import type { ReactNode } from "react";

/** Round subject symbols, shown until real teacher photos are added. */
export type SubjectName =
  | "principal"
  | "blocks"
  | "book"
  | "english"
  | "maths"
  | "science"
  | "hindi"
  | "globe"
  | "computer";

const centred = (art: ReactNode) => (
  <g transform="translate(26 26) scale(1.215)">{art}</g>
);

const badges: Record<SubjectName, { background: string; art: ReactNode }> = {
  principal: {
    background: "#1c4db5",
    art: (
      <>
        <circle cx="60" cy="44" r="16" fill="#fff" />
        <path d="M28 92q2-26 32-26t32 26z" fill="#fff" />
        <path d="m60 68 7 8-7 14-7-14z" fill="#ff7d52" />
      </>
    ),
  },
  blocks: {
    background: "#e6dcff",
    art: centred(
      <>
        <rect x="6" y="30" width="22" height="22" rx="4" fill="#ee6a4d" />
        <rect x="30" y="30" width="22" height="22" rx="4" fill="#2f9fe0" />
        <rect x="18" y="6" width="22" height="22" rx="4" fill="#ffcb2e" />
        <path
          d="M13 46l4-10 4 10M14.5 43h5"
          stroke="#fff"
          strokeWidth="2.5"
          fill="none"
        />
        <path d="M41 35v12M36 41h10" stroke="#fff" strokeWidth="3" />
        <circle cx="29" cy="17" r="5" fill="#fff" />
      </>,
    ),
  },
  book: {
    background: "#d8f3ff",
    art: centred(
      <>
        <path
          d="M28 14Q16 6 4 10v36q12-4 24 4 12-8 24-4V10q-12-4-24 4z"
          fill="#2f9fe0"
        />
        <path d="M28 14v36q12-8 24-4V10q-12-4-24 4z" fill="#8fddfb" />
        <path
          d="M34 22q7-4 12-3M34 30q7-4 12-3M10 19q6-1 12 3M10 27q6-1 12 3"
          stroke="#fff"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </>,
    ),
  },
  english: {
    background: "#c93a68",
    art: (
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fontSize="46"
        fill="#fff"
        className="font-display font-bold"
      >
        Aa
      </text>
    ),
  },
  maths: {
    background: "#1779ab",
    art: (
      <>
        <path
          d="M34 42h20M44 32v20M68 42h20M37 70l14 14M51 70 37 84M68 77h20"
          stroke="#fff"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="78" cy="66" r="4" fill="#fff" />
        <circle cx="78" cy="88" r="4" fill="#fff" />
      </>
    ),
  },
  science: {
    background: "#fff0c8",
    art: centred(
      <>
        <path d="M21 6h14v16l14 24q2 6-4 6H11q-6 0-4-6l14-24z" fill="#8fdcc2" />
        <path d="M14 36h28l7 10q2 6-4 6H11q-6 0-4-6z" fill="#22a06b" />
        <path
          d="M18 6h20"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="23" cy="43" r="3.5" fill="#fff" />
        <circle cx="33" cy="46" r="2.5" fill="#fff" />
      </>,
    ),
  },
  hindi: {
    background: "#c9481f",
    art: (
      <text
        x="60"
        y="80"
        textAnchor="middle"
        fontSize="58"
        fill="#fff"
        className="font-hindi font-semibold"
      >
        अ
      </text>
    ),
  },
  globe: {
    background: "#177a5c",
    art: (
      <g fill="none" stroke="#fff" strokeWidth="5">
        <circle cx="60" cy="60" r="30" />
        <ellipse cx="60" cy="60" rx="13" ry="30" />
        <path d="M33 49h54M33 71h54" />
      </g>
    ),
  },
  computer: {
    background: "#274a63",
    art: (
      <>
        <rect x="28" y="32" width="64" height="42" rx="6" fill="#fff" />
        <path
          d="m40 46 8 7-8 7M54 61h14"
          stroke="#274a63"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M52 74h16v8H52zM42 82h36v7H42z" fill="#ffcd57" />
      </>
    ),
  },
};

export function SubjectBadge({ name }: { name: SubjectName }) {
  const { background, art } = badges[name];
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="size-18 shrink-0 rounded-full"
    >
      <circle cx="60" cy="60" r="58" fill={background} />
      {art}
    </svg>
  );
}
