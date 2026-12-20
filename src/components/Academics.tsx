import { pillars } from "@/content/school";
import { IconTile } from "./IconTile";
import { Section, SectionHeading } from "./Section";

export function Academics() {
  return (
    <Section id="academics" tone="navy">
      <SectionHeading
        onDark
        label="Academics"
        title="How our students learn"
        text="Class tests, home practice and parent-teacher meetings keep every family informed."
      />
      <ul className="grid gap-3.5 md:grid-cols-3 md:gap-6">
        {pillars.map(({ icon, title, text }, index) => (
          <li
            key={title}
            className="grid content-start gap-3 card-dark px-6 pt-6.5 pb-7.5"
          >
            <IconTile icon={icon} index={index} />
            <h3 className="text-[21px]">{title}</h3>
            <p className="text-[15.5px] leading-[1.6] text-haze">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
