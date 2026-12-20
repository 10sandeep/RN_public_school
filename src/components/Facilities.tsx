import { facilities, otherFacilities } from "@/content/school";
import { CardRow } from "./CardRow";
import { Icon } from "./Icon";
import { PhotoCardItem } from "./PhotoCardItem";
import { Section, SectionHeading } from "./Section";

export function Facilities() {
  return (
    <Section id="facilities" tone="mist">
      <SectionHeading
        label="School facilities"
        title="Places to study, practise and play"
      />
      <CardRow label="Facilities" itemName="facility">
        {facilities.map((card, index) => (
          <PhotoCardItem key={card.title} card={card} index={index} />
        ))}
      </CardRow>
      <ul className="grid gap-4 min-[520px]:grid-cols-2 lg:grid-cols-4">
        {otherFacilities.map(({ icon, title, text }) => (
          <li
            key={title}
            className="flex items-center gap-3.5 card px-4.5 py-4 text-[15px] leading-[1.35] text-muted"
          >
            <Icon
              name={icon}
              className="size-7.5 text-royal"
              strokeWidth={1.9}
            />
            <span>
              <b className="block text-base text-ink">{title}</b>
              {text}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
