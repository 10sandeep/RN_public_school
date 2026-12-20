import Image from "next/image";
import { faculty } from "@/content/school";
import { Section, SectionHeading } from "./Section";
import { SubjectBadge } from "./SubjectBadge";

export function Faculty() {
  return (
    <Section id="faculty" tone="mist">
      <SectionHeading
        label="Our faculty"
        title="The teachers behind every class"
      />
      <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {faculty.map(({ role, classes, symbol, name, photo }) => (
          <li
            key={name ?? role}
            className="flex items-center gap-4.5 card px-4.5 py-4"
          >
            {photo ? (
              <Image
                src={photo}
                alt={name ?? role}
                width={144}
                height={144}
                className="size-18 shrink-0 rounded-full object-cover"
              />
            ) : (
              <SubjectBadge name={symbol} />
            )}
            <div>
              <h3 className="text-[19px]">{name ?? role}</h3>
              <p className="mt-0.5 text-[15px] leading-[1.4] text-muted">
                {name ? `${role}. ${classes}` : classes}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
