import { admissionDocuments, school } from "@/content/school";
import { EnquiryForm } from "./EnquiryForm";
import { Pill, Section, SectionTitle } from "./Section";

const steps = [
  {
    title: "Send the enquiry",
    text: "Tell us your child’s name and class.",
    colour: "bg-sun",
  },
  {
    title: "Speak with the office",
    text: "Ask about seats, fees and dates.",
    colour: "bg-coral",
  },
  {
    title: "Visit the school",
    text: "See the classrooms and meet the staff.",
    colour: "bg-mint",
  },
];

export function Admission() {
  return (
    <Section id="admission">
      <div className="grid items-start gap-[clamp(28px,5vw,70px)] lg:grid-cols-[5fr_7fr]">
        <div className="grid justify-items-start gap-3.5">
          <Pill>Admissions</Pill>
          <SectionTitle>Admission enquiry</SectionTitle>
          <p className="text-muted">
            Fill in this short form and the school office will contact you.
            There is no fee and no obligation.
          </p>
          <ol className="mt-2.5 grid gap-4">
            {steps.map(({ title, text, colour }, index) => (
              <li key={title} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className={`grid size-11 shrink-0 place-items-center rounded-xl text-xl font-bold ${colour}`}
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-[21px]">{title}</h3>
                  <p className="text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <h3 className="mt-3.5 text-[21px]">Documents to keep ready</h3>
          <ul className="list-disc pl-5 text-muted marker:text-royal">
            {admissionDocuments.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-[10px] border border-line bg-white p-[clamp(20px,3.2vw,40px)]">
          <EnquiryForm
            schoolName={school.name}
            phone={school.phone}
            whatsapp={school.whatsapp}
          />
        </div>
      </div>
    </Section>
  );
}
