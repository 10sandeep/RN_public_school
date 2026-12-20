import { stats } from "@/content/school";
import { IconTile } from "./IconTile";

export function Stats() {
  return (
    <section
      aria-label="School in numbers"
      className="bg-navy py-[clamp(36px,4vw,56px)] gutter text-white"
    >
      <ul className="mx-auto grid max-w-300 grid-cols-2 gap-3 md:grid-cols-4 md:gap-5.5">
        {stats.map(({ icon, value, label }, index) => (
          <li
            key={label}
            className="flex flex-col items-center card-dark px-3.5 py-6 text-center"
          >
            <IconTile icon={icon} index={index} />
            <b className="mt-3 text-[37px] leading-[1.15]">{value}</b>
            <span className="text-[15px] leading-[1.4] text-haze">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
