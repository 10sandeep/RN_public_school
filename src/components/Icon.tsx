const paths = {
  arrow: "M11 6h17v17M28 6 7 27",
  book: "M17 9Q11 5 4 6v21q7-1 13 3 6-4 13-3V6q-7-1-13 3zM17 9v21",
  bus: "M4 7h26v18H4zM4 16h26M13 7v9M21 7v9M8 25v4M26 25v4M9 21h1M24 21h1",
  cap: "M17 6 2 13l15 7 15-7zM8 16v8q9 7 18 0v-8M32 13v9",
  chat: "M5 30l2-7a13 12 0 1 1 5 5zM12 14h10M12 19h6",
  close: "M8 8l18 18M26 8 8 26",
  clock: "M17 4a13 13 0 1 0 .01 0M17 10v8l5 3",
  computer: "M4 6h26v17H4zM13 29h8M17 23v6",
  firstAid: "M4 10h26v19H4zM12 10V5h10v5M17 15v9M12.5 19.5h9",
  flask: "M13 4h8M14.5 4v9L6 27q-1 3 2 3h18q3 0 2-3l-8.5-14V4M10 21h14",
  heart: "M17 29Q3 20 4 11q2-7 8-5 3 1 5 5 2-4 5-5 6-2 8 5 1 9-13 18z",
  horn: "M5 13v8h5l14 7V6L10 13zM10 21l3 9h4l-3-8M28 13q3 4 0 8",
  left: "M21 6 10 17l11 11",
  mail: "M4 8h26v19H4zM4 9l13 10L30 9",
  people:
    "M13 16a5.5 5.5 0 1 0 .01 0M3 29q0-9 10-9t10 9M23 5q5 1 5 6t-5 6M26 20q6 2 6 9",
  phone: "M8 4h5l3 8-4 3q2 5 7 7l3-4 8 3v5q0 4-4 4Q8 28 4 8q0-4 4-4z",
  pin: "M17 31Q6 20 6 13a11 11 0 0 1 22 0Q28 20 17 31zM17 9a4 4 0 1 0 .01 0",
  right: "m13 6 11 11-11 11",
  steps: "M4 29h7v-7h7v-7h7V8h6",
  water: "M17 4Q7 16 7 21a10 10 0 0 0 20 0Q27 16 17 4zM12 22q1 4 5 5",
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className = "size-6",
  strokeWidth = 2.4,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 34 34"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
