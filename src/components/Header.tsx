import { school } from "@/content/school";
import { button } from "./button";
import { Crest } from "./Crest";
import { Icon, type IconName } from "./Icon";
import { MainNav } from "./MainNav";

export function Header() {
  const facts: { icon: IconName; text: string; href?: string }[] = [
    school.phone
      ? {
          icon: "phone",
          text: school.phone,
          href: `tel:${school.phone.replace(/[^+\d]/g, "")}`,
        }
      : { icon: "pin", text: school.locality },
    { icon: "cap", text: school.classes },
  ];
  if (school.affiliationNumber)
    facts.push({
      icon: "book",
      text: `Affiliation No. ${school.affiliationNumber}`,
    });

  return (
    <div className="sticky top-0 z-30 bg-sun pt-[env(safe-area-inset-top,0px)] md:bg-transparent">
      <div className="bg-sun py-1.75 gutter">
        <div className="mx-auto flex max-w-330 items-center justify-between gap-2.5 max-[374px]:justify-end">
          <ul className="flex flex-wrap gap-2 max-[374px]:hidden">
            {facts.map(({ icon, text, href }) => (
              <li
                key={text}
                className="flex items-center gap-1.75 rounded-full bg-white/40 px-3 py-1.25 text-sm leading-[1.4] font-semibold whitespace-nowrap max-sm:not-first:hidden sm:px-3.5"
              >
                <Icon name={icon} className="size-4" />
                {href ? <a href={href}>{text}</a> : text}
              </li>
            ))}
          </ul>
          <a href="#admission" className={button.small}>
            Admission enquiry
          </a>
        </div>
      </div>
      <header className="relative bg-navy/88 py-2.25 gutter text-white backdrop-blur-[10px]">
        <div className="mx-auto flex min-h-12.5 max-w-330 items-center justify-between gap-3 sm:gap-4">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <Crest className="h-12 w-10" />
            <span>
              <b className="block font-display text-xl leading-[1.15] font-bold max-[359px]:text-[17px]">
                {school.name}
              </b>
              <small className="block text-[13px] leading-[1.3] text-[#dce7fc]">
                {school.locality}
              </small>
            </span>
          </a>
          <MainNav />
        </div>
      </header>
    </div>
  );
}
