const base =
  "inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-semibold leading-tight no-underline transition-colors disabled:cursor-wait disabled:opacity-70";

/** Shared button styles for links and buttons. */
export const button = {
  primary: `${base} min-h-12 px-6 py-2.5 text-base bg-royal text-white shadow-[0_8px_18px_#1c4db533] hover:bg-navy`,
  secondary: `${base} min-h-12 px-6 py-2.5 text-base border border-line bg-white text-ink hover:bg-mist`,
  sun: `${base} min-h-12 px-6 py-2.5 text-base bg-sun text-ink hover:bg-[#ffd95e]`,
  small: `${base} min-h-9 px-4.5 py-1.5 text-sm whitespace-nowrap bg-royal text-white hover:bg-navy`,
};
