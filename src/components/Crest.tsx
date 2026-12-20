/** Placeholder crest. Replace with the school's own logo when it is ready. */
export function Crest({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 42 50" aria-hidden="true" className={className}>
      <path
        d="M1 1h40v26c0 11-8 18-20 22C9 45 1 38 1 27z"
        className="fill-sun"
      />
      <path
        d="M4 4h34v23c0 9-6.5 15-17 18.8C10.5 42 4 36 4 27z"
        className="fill-royal"
      />
      <text
        x="21"
        y="22"
        textAnchor="middle"
        fontSize="15"
        className="fill-white font-display font-bold"
      >
        RN
      </text>
      <path
        d="M11 28q5.5-1.5 10 1.5 4.5-3 10-1.5v7q-5.5-1.5-10 1.5-4.5-3-10-1.5zM21 29.5v7"
        className="stroke-sun"
        fill="none"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
