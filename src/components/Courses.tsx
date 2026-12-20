import { courses, school } from "@/content/school";
import { Section, SectionHeading } from "./Section";

const headColours = [
  "bg-brick text-white",
  "bg-sun text-ink",
  "bg-leaf text-white",
  "bg-royal text-white",
];

export function Courses() {
  return (
    <Section id="courses">
      <SectionHeading label="Courses" title={school.classes} />
      <ul className="grid gap-5 min-[560px]:grid-cols-2 lg:grid-cols-4">
        {courses.map(({ stage, classes, text, subjects }, index) => (
          <li
            key={stage}
            className="overflow-hidden card"
          >
            <div
              className={`px-5.5 py-5 ${headColours[index % headColours.length]}`}
            >
              <h3 className="text-2xl">{stage}</h3>
              <span className="block pt-0.5 text-[15px] leading-normal font-semibold">
                {classes}
              </span>
            </div>
            <div className="px-5.5 pt-4.5 pb-5.5 text-[15.5px]">
              <p className="mb-3 leading-[1.55] text-muted">{text}</p>
              <ul className="divide-y divide-line border-t border-line font-medium">
                {subjects.map((subject) => (
                  <li key={subject} className="py-2">
                    {subject}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
