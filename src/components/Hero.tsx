import { school } from "@/content/school";
import { HeroCarousel } from "./HeroCarousel";
import { Icon } from "./Icon";

const quickLinks = [
  { label: "Admission enquiry", href: "#admission" },
  { label: "Courses by class", href: "#courses" },
];

export function Hero() {
  return (
    <section className="relative flex flex-col bg-navy md:-mt-17 md:block md:h-[clamp(540px,calc(100vh-100px),900px)]">
      <HeroCarousel />

      <div className="order-last bg-navy px-4 py-4.5 text-white md:absolute md:top-24 md:right-[max(2.5vw,16px)] md:w-80 md:rounded-[14px] md:bg-[#122f74e0] md:p-4 md:backdrop-blur-sm">
        <h2 className="mb-3 flex items-center gap-2.5 text-[19px]">
          <Icon name="book" className="size-6 text-sun" />
          Quick links
        </h2>
        <ul className="grid gap-2">
          {quickLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="flex items-center justify-between rounded-[10px] bg-white/12 px-3.5 py-2.75 text-[15px] leading-[1.4] font-medium hover:bg-white/22"
              >
                {label}
                <Icon name="arrow" className="size-4.25" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[#163e96eb] py-5 gutter text-center text-white md:absolute md:inset-x-0 md:bottom-0">
        <h1 className="text-[clamp(27px,3.1vw,40px)]">
          Learning with care, growing with confidence
        </h1>
        <p className="mt-1 text-[clamp(16px,1.3vw,18.5px)] text-[#e6eefd]">
          School and nursery in Patna: {school.classes}, on {school.locality}
        </p>
      </div>
    </section>
  );
}
