import { gallery } from "@/content/school";
import { CardRow } from "./CardRow";
import { PhotoCardItem } from "./PhotoCardItem";
import { Section, SectionHeading } from "./Section";

export function Gallery() {
  return (
    <Section id="gallery" tone="mist">
      <SectionHeading label="School life" title="Photo gallery" />
      <CardRow label="Photo gallery" itemName="photo">
        {gallery.map((card, index) => (
          <PhotoCardItem key={card.title} card={card} index={index} />
        ))}
      </CardRow>
    </Section>
  );
}
