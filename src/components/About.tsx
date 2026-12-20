import Image from "next/image";
import { principal, school } from "@/content/school";
import { button } from "./button";
import { Pill, Section, SectionTitle } from "./Section";

const lead =
  "w-full rounded-[14px] bg-linear-to-r from-butter to-white px-6 py-5 text-[19px] leading-[1.6] font-medium text-ink";

export function About() {
  const hasMessage = Boolean(principal.message);
  const photo = (hasMessage && principal.photo) || "/images/study-time.jpg";

  return (
    <Section id="about">
      <div className="grid items-center gap-[clamp(30px,5.5vw,80px)] lg:grid-cols-[1.35fr_1fr]">
        <div className="grid justify-items-start gap-4.5 text-muted">
          <Pill>{hasMessage ? "Principal’s message" : "About the school"}</Pill>
          <div className="text-ink">
            <SectionTitle>
              {hasMessage
                ? "A message from our Principal"
                : "Welcome to R\u00a0N\u00a0Public School"}
            </SectionTitle>
          </div>
          {hasMessage ? (
            <p className={lead}>{principal.message}</p>
          ) : (
            <>
              <p className={lead}>
                A child can join us in Nursery and stay until the Class 10 board
                exam, with familiar teachers and friends.
              </p>
              <p>
                With around 300 students across 13 class levels, there are about
                23 children at each level. Teachers can follow each child’s
                progress and speak to parents early when help is needed.
              </p>
              <p>
                Parents are welcome to visit, see the classrooms and meet the
                staff before applying.
              </p>
            </>
          )}
          <a href="#admission" className={button.primary}>
            Plan a visit
          </a>
        </div>

        <figure className="relative aspect-4/3 overflow-hidden rounded-[22px] shadow-[0_24px_50px_#14213d2e] lg:aspect-[1/1.02]">
          <Image
            src={photo}
            alt={
              hasMessage && principal.photo
                ? principal.name || "Principal"
                : "Two students studying together in a classroom"
            }
            fill
            sizes="(max-width: 1023px) 92vw, 720px"
            className="object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-b from-[#12285c00] to-[#12285ce6] px-6 pt-20 pb-5.5 text-white">
            <b className="block font-display text-[21px] leading-tight font-bold [font-variant-numeric:lining-nums]">
              {hasMessage ? principal.name || "Principal" : school.classes}
            </b>
            <span className="text-[15px] text-[#ffe48a]">
              {hasMessage ? `Principal, ${school.name}` : school.locality}
            </span>
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
