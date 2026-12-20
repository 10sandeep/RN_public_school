import { cacheLife } from "next/cache";
import Image from "next/image";
import type { ReactNode } from "react";
import { navLinks, school } from "@/content/school";
import { button } from "./button";
import { Icon, type IconName } from "./Icon";

const footerLinks = [
  ...navLinks.filter(({ href }) => href !== "#contact"),
  { label: "Admission", href: "#admission" },
];

async function Copyright() {
  "use cache";
  cacheLife("days");
  return (
    <span>
      © {new Date().getFullYear()} {school.name}, Patna
    </span>
  );
}

export function Footer() {
  const contact: { icon: IconName; label: string; value: ReactNode }[] = [
    { icon: "pin", label: "Address", value: school.address },
    {
      icon: "phone",
      label: "Phone",
      value: school.phone && (
        <a href={`tel:${school.phone.replace(/[^+\d]/g, "")}`}>
          {school.phone}
        </a>
      ),
    },
    {
      icon: "chat",
      label: "WhatsApp",
      value: school.whatsapp && (
        <a
          href={`https://wa.me/${school.whatsapp}`}
          target="_blank"
          rel="noopener"
        >
          +{school.whatsapp}
        </a>
      ),
    },
    {
      icon: "mail",
      label: "Email",
      value: school.email && (
        <a href={`mailto:${school.email}`}>{school.email}</a>
      ),
    },
    { icon: "clock", label: "Office hours", value: school.officeHours },
  ];

  const rule = <div className="mt-2 mb-4 h-0.75 w-12 bg-sun" />;

  return (
    <footer
      id="contact"
      className="relative isolate overflow-hidden bg-navy pt-[clamp(52px,6vw,84px)] gutter pb-[max(26px,env(safe-area-inset-bottom,0px))] text-[#e0e9fc]"
    >
      <Image
        src="/images/patna.jpg"
        alt=""
        fill
        sizes="(max-width: 767px) 200vw, 100vw"
        className="-z-20 object-cover object-[50%_46%]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#122f74d9] to-[#122f74f2]" />

      <div className="mx-auto max-w-300">
        <div className="grid gap-x-[clamp(28px,5vw,72px)] gap-y-9 min-[560px]:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1.5fr]">
          <div>
            <p className="mb-4 font-display text-[25px] leading-[1.15] font-bold text-white">
              {school.name}
            </p>
            <p>
              A school for children from {school.classes}, with around 300
              students.
            </p>
            <p
              lang="hi"
              className="mt-2.5 font-hindi text-lg leading-normal font-semibold text-[#ffe48a]"
            >
              {school.nameHindi}
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-[21px] text-white">Useful links</h3>
            {rule}
            <ul className="grid grid-cols-2 gap-x-5">
              {footerLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-block py-1.75 hover:text-white hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-[560px]:max-lg:col-span-2">
            <h2 className="text-[27px] text-white">Contact us</h2>
            {rule}
            <dl className="mb-5">
              {contact.map(({ icon, label, value }) => (
                <div
                  key={label}
                  className="grid grid-cols-[24px_6.5rem_1fr] items-start gap-3 py-2"
                >
                  <Icon name={icon} className="mt-0.75 size-5 text-sun" />
                  <dt className="text-[#b9cdf6]">{label}</dt>
                  <dd className="font-medium wrap-anywhere text-white [&_a]:underline">
                    {value || (
                      <span className="font-normal text-[#b9cdf6]">
                        To be added
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href={school.mapUrl}
              target="_blank"
              rel="noopener"
              className={button.sun}
            >
              Boring Road on Google Maps
            </a>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap justify-between gap-x-6 gap-y-1.5 border-t border-white/18 pt-5 text-sm text-[#c8d7f8]">
          <Copyright />
          <span>Background photo: Patliputra Karuna Stupa, Patna</span>
        </div>
      </div>
    </footer>
  );
}
