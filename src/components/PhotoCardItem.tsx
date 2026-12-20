import Image from "next/image";
import type { PhotoCard } from "@/content/school";

const tagColours = [
  "bg-sun text-ink",
  "bg-brick text-white",
  "bg-leaf text-white",
  "bg-royal text-white",
];

export function PhotoCardItem({
  card,
  index,
}: {
  card: PhotoCard;
  index: number;
}) {
  return (
    <li className="shrink-0 basis-[86%] snap-start overflow-hidden card sm:basis-[calc((100%-24px)/2)] lg:basis-[calc((100%-48px)/3)]">
      <div className="relative aspect-16/10">
        <Image
          src={card.photo}
          alt={card.title}
          fill
          sizes="(max-width: 639px) 80vw, (max-width: 1023px) 46vw, 390px"
          className="object-cover"
        />
        <span
          className={`absolute bottom-3.5 left-3.5 rounded-lg px-3 py-1 text-sm leading-[1.4] font-bold ${tagColours[index % tagColours.length]}`}
        >
          {card.tag}
        </span>
      </div>
      <div className="px-5.5 pt-5 pb-6">
        <h3 className="text-[21px]">{card.title}</h3>
        {card.text && (
          <p className="mt-1.5 text-[15.5px] leading-[1.55] text-muted">
            {card.text}
          </p>
        )}
      </div>
    </li>
  );
}
