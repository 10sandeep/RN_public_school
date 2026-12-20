"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  CLASS_OPTIONS,
  MAX_LENGTH,
  enquirySummary,
  parseEnquiry,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { button } from "./button";

type Props = { schoolName: string; phone: string; whatsapp: string };

type Result = {
  outcome: "sent" | "whatsapp" | "notConnected";
  enquiry: Enquiry;
};

const IdPrefix = createContext("enquiry");

const fieldOrder: (keyof Enquiry)[] = [
  "child",
  "className",
  "parent",
  "mobile",
  "email",
  "consent",
];

function readForm(form: HTMLFormElement): Enquiry {
  const data = new FormData(form);
  return parseEnquiry({
    ...Object.fromEntries(data),
    consent: data.get("consent") === "on",
  });
}

export function EnquiryForm(props: Props) {
  // The form can be on the page twice (section and pop-up): keep ids unique.
  const prefix = `enquiry${useId().replace(/:/g, "")}`;
  return (
    <IdPrefix.Provider value={prefix}>
      <EnquiryFormBody {...props} />
    </IdPrefix.Provider>
  );
}

function EnquiryFormBody({ schoolName, phone, whatsapp }: Props) {
  const prefix = useContext(IdPrefix);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const showErrors = (form: HTMLFormElement, found: EnquiryErrors) => {
    setErrors(found);
    const first = fieldOrder.find((name) => found[name]);
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const enquiry = readForm(form);
    const found = validateEnquiry(enquiry);
    setFailure("");
    showErrors(form, found);
    if (Object.keys(found).length > 0) return;

    setSending(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...enquiry,
          website: new FormData(form).get("website"),
        }),
      });
      const reply = await response.json();
      if (response.status === 422) return showErrors(form, reply.errors);
      if (!response.ok) throw new Error("Not delivered");
      setResult({
        enquiry,
        outcome: reply.delivered
          ? "sent"
          : whatsapp
            ? "whatsapp"
            : "notConnected",
      });
    } catch {
      setFailure(
        `Your enquiry was not sent. Check your internet connection and try again${phone ? `, or call ${phone}` : ""}.`,
      );
    } finally {
      setSending(false);
    }
  }

  /** Once a field shows an error, check it again as the parent types. */
  function handleChange(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as keyof Enquiry;
    if (!errors[name]) return;
    const message = validateEnquiry(readForm(event.currentTarget))[name];
    setErrors((current) => ({ ...current, [name]: message }));
  }

  function handleBack(clear: boolean) {
    if (clear) formRef.current?.reset();
    setResult(null);
    requestAnimationFrame(() =>
      formRef.current?.querySelector<HTMLElement>('[name="child"]')?.focus(),
    );
  }

  return (
    <>
      {/* Kept on the page while the result shows, so "Change details" works. */}
      <form
        ref={formRef}
        method="post"
        action="/api/enquiry"
        noValidate
        hidden={result !== null}
        onSubmit={handleSubmit}
        onChange={handleChange}
        className="grid gap-4.5 min-[520px]:grid-cols-2 [&[hidden]]:hidden"
      >
        <Field name="child" label="Child’s full name" error={errors.child}>
          {(props) => (
            <input
              {...props}
              required
              autoComplete="off"
              maxLength={MAX_LENGTH.child}
            />
          )}
        </Field>
        <Field name="className" label="Class required" error={errors.className}>
          {(props) => (
            <select {...props} required defaultValue="">
              <option value="">Choose a class</option>
              {CLASS_OPTIONS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          )}
        </Field>
        <Field
          name="parent"
          label="Parent or guardian’s name"
          error={errors.parent}
        >
          {(props) => (
            <input
              {...props}
              required
              autoComplete="name"
              maxLength={MAX_LENGTH.parent}
            />
          )}
        </Field>
        <Field name="mobile" label="Mobile number" error={errors.mobile}>
          {(props) => (
            <input
              {...props}
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={MAX_LENGTH.mobile}
              placeholder="10-digit number"
            />
          )}
        </Field>
        <Field name="email" label="Email" optional wide error={errors.email}>
          {(props) => (
            <input
              {...props}
              type="email"
              autoComplete="email"
              maxLength={MAX_LENGTH.email}
            />
          )}
        </Field>
        <Field name="currentSchool" label="Current school" optional wide>
          {(props) => (
            <input
              {...props}
              autoComplete="off"
              maxLength={MAX_LENGTH.currentSchool}
            />
          )}
        </Field>
        <Field name="question" label="Your question" optional wide>
          {(props) => (
            <textarea {...props} rows={3} maxLength={MAX_LENGTH.question} />
          )}
        </Field>

        <div className="col-span-full">
          <label className="grid cursor-pointer grid-cols-[24px_1fr] gap-3">
            <input
              type="checkbox"
              name="consent"
              required
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={
                errors.consent ? `${prefix}-consent-error` : undefined
              }
              className="mt-0.5 size-5.5 accent-royal"
            />
            <span>
              I am the parent or guardian, and the school may contact me about
              this enquiry.
            </span>
          </label>
          <ErrorText id={`${prefix}-consent-error`} text={errors.consent} />
        </div>

        {/* Trap for spam bots. Hidden from people and screen readers. */}
        <div hidden>
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-label="Leave empty"
          />
        </div>

        <div className="col-span-full">
          <button
            type="submit"
            disabled={sending}
            className={`${button.primary} w-full`}
          >
            {sending ? "Sending…" : "Send enquiry"}
          </button>
          <div role="alert">
            <ErrorText id={`${prefix}-send-error`} text={failure} />
          </div>
        </div>
      </form>

      {result && (
        <EnquiryResult
          {...result}
          schoolName={schoolName}
          phone={phone}
          whatsapp={whatsapp}
          onBack={handleBack}
        />
      )}
    </>
  );
}

type ControlProps = Pick<
  ComponentProps<"input">,
  "id" | "name" | "className" | "aria-invalid" | "aria-describedby"
>;

function Field({
  name,
  label,
  error,
  optional = false,
  wide = false,
  children,
}: {
  name: keyof Enquiry;
  label: string;
  error?: string;
  optional?: boolean;
  wide?: boolean;
  children: (props: ControlProps) => ReactNode;
}) {
  const id = `${useContext(IdPrefix)}-${name}`;
  return (
    <div className={`min-w-0 ${wide ? "col-span-full" : ""}`}>
      <label htmlFor={id} className="mb-1.5 block text-[15.5px] font-semibold">
        {label}
        {optional && (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children({
        id,
        name,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? `${id}-error` : undefined,
        className:
          "block min-h-12.5 w-full rounded-[10px] border border-[#7d8eb0] bg-white px-3.5 py-2.5 leading-[1.4] placeholder:text-[#62708c] aria-invalid:border-[#b51a30] aria-invalid:ring-1 aria-invalid:ring-[#b51a30]",
      })}
      <ErrorText id={`${id}-error`} text={error} />
    </div>
  );
}

function ErrorText({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-1.5 text-[15px] leading-[1.35] text-[#a81329]">
      {text}
    </p>
  );
}

function EnquiryResult({
  outcome,
  enquiry,
  schoolName,
  phone,
  whatsapp,
  onBack,
}: Result & Props & { onBack: (clear: boolean) => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const rows = enquirySummary(enquiry);

  useEffect(() => {
    panelRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollIntoView({ block: "center" });
  }, []);

  const copy = {
    sent: {
      title: "Enquiry sent",
      text: "Thank you. The school office will call you on the number below.",
    },
    whatsapp: {
      title: "One more tap",
      text: "Your enquiry is ready. Open WhatsApp and press send, so it reaches the school.",
    },
    notConnected: {
      title: "This enquiry was not sent",
      text: `Online enquiries are not switched on yet. Please ${phone ? `call ${phone}` : "visit the school office"} with these details.`,
    },
  }[outcome];

  const whatsappText = [
    `Admission enquiry, ${schoolName}`,
    "",
    ...rows.map((row) => row.join(": ")),
  ].join("\n");

  return (
    <div ref={panelRef} tabIndex={-1} className="outline-none">
      <h3 className="text-[26px]">{copy.title}</h3>
      <p className="mt-2">{copy.text}</p>
      <dl className="my-5 grid grid-cols-[auto_1fr] gap-x-5.5 gap-y-2">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd className="font-bold wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3">
        {outcome === "whatsapp" && (
          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noopener"
            className={button.primary}
          >
            Send on WhatsApp
          </a>
        )}
        <button
          type="button"
          onClick={() => onBack(outcome === "sent")}
          className={outcome === "sent" ? button.primary : button.secondary}
        >
          {outcome === "sent" ? "Send another enquiry" : "Change details"}
        </button>
      </div>
    </div>
  );
}
