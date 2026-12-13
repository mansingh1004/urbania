"use client";

import { motion } from "framer-motion";
import { CircleCheck, Clock3, Mail, MapPin, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { findVisible } from "@/lib/findVisible";
import { site, whatsappLink } from "@/lib/site";
import { useToday } from "@/lib/useToday";
import { useEnquiry, type EnquiryDraft } from "./Providers";
import { WhatsAppIcon } from "./ui/BrandIcons";
import { Reveal } from "./ui/Reveal";

type FieldName = Exclude<keyof EnquiryDraft, "interest">;
type Errors = Partial<Record<FieldName, string>>;

interface FieldConfig {
  name: FieldName;
  label: string;
  type?: "text" | "tel" | "email" | "date";
  autoComplete?: string;
  placeholder?: string;
}

const fields: FieldConfig[] = [
  { name: "fullName", label: "Full Name", autoComplete: "name", placeholder: "Your name" },
  {
    name: "mobile",
    label: "Mobile Number",
    type: "tel",
    autoComplete: "tel",
    placeholder: "10-digit number",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
  },
  { name: "travelDate", label: "Travel Date", type: "date" },
  { name: "pickup", label: "Pickup Location", placeholder: "City or address" },
  { name: "destination", label: "Destination", placeholder: "Where to?" },
];

function validate(draft: EnquiryDraft, today: string): Errors {
  const errors: Errors = {};
  if (!draft.fullName.trim()) errors.fullName = "Enter your name";
  if (draft.mobile.replace(/\D/g, "").length < 10)
    errors.mobile = "Enter a valid 10-digit mobile number";
  if (!/^\S+@\S+\.\S+$/.test(draft.email.trim())) errors.email = "Enter a valid email address";
  if (!draft.travelDate) errors.travelDate = "Choose a travel date";
  else if (draft.travelDate < today) errors.travelDate = "Choose a future date";
  if (!draft.pickup.trim()) errors.pickup = "Enter a pickup location";
  if (!draft.destination.trim()) errors.destination = "Enter a destination";
  return errors;
}

export function ContactSection() {
  const { startEnquiry } = useEnquiry();

  return (
    <section id="contact" className="section-y bg-midnight text-white">
      <div className="shell grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="flex flex-col">
          <h2 className="display-lg">Your Journey Begins With Luxury</h2>
          <p className="mt-3 max-w-md leading-relaxed text-white/80">
            Book your premium Urbania experience today.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => startEnquiry()} className="btn btn-gold">
              Book Now
            </button>
            <a href={site.phone.href} className="btn btn-ghost">
              <Phone className="size-4" aria-hidden="true" />
              Contact Us
            </a>
            <a
              href={whatsappLink("Hello, I would like to enquire about a Force Urbania rental.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <WhatsAppIcon className="size-[1.125rem]" />
              WhatsApp Us
            </a>
          </div>

          <ul className="mt-8 space-y-4 border-t border-white/15 pt-6 text-white/85">
            <li className="flex items-center gap-4">
              <Phone className="size-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <a href={site.phone.href} className="hover:text-gold">
                {site.phone.label}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="size-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <a href={site.email.href} className="break-all hover:text-gold">
                {site.email.label}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <MapPin className="size-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              {site.address}
            </li>
            <li className="flex items-center gap-4">
              <Clock3 className="size-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              {site.hours}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div id="enquiry-form" className="scroll-mt-4 rounded-3xl bg-royal p-6 sm:p-8">
            <EnquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function EnquiryForm() {
  const today = useToday();
  const { draft, updateDraft, resetDraft } = useEnquiry();
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState<EnquiryDraft | null>(null);

  function change(name: FieldName, value: string) {
    updateDraft({ [name]: value });
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate(draft, today);
    setErrors(found);
    const firstInvalid = fields.find((field) => found[field.name]);
    if (firstInvalid) {
      findVisible(firstInvalid.name)?.focus();
      return;
    }
    // Frontend only: nothing is sent anywhere.
    setSubmitted(draft);
    resetDraft();
  }

  // A new selection made elsewhere on the page brings the form back.
  if (submitted && !draft.interest) {
    return <SuccessMessage enquiry={submitted} onReset={() => setSubmitted(null)} />;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h3 className="font-display text-2xl leading-tight">Request a quotation</h3>

      {draft.interest && (
        <p className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-gold/15 py-1.5 pl-4 pr-1.5 text-[0.9375rem]">
          <span>
            Enquiring about <span className="font-semibold text-gold">{draft.interest}</span>
          </span>
          <button
            type="button"
            aria-label="Remove selection"
            onClick={() => updateDraft({ interest: "" })}
            className="grid size-10 shrink-0 place-items-center rounded-lg transition-colors hover:bg-white/10"
          >
            <X className="size-4" />
          </button>
        </p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map(({ name, label, type = "text", autoComplete = "off", placeholder }) => (
          <div key={name} className="min-w-0">
            <label
              htmlFor={name}
              className="mb-1.5 block text-[0.9375rem] font-medium text-white/90"
            >
              {label}
            </label>
            <input
              id={name}
              name={name}
              type={type}
              required
              autoComplete={autoComplete}
              placeholder={placeholder}
              min={type === "date" ? today || undefined : undefined}
              value={draft[name]}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              onChange={(event) => change(name, event.target.value)}
              className="field field-dark"
            />
            {errors[name] && (
              <p id={`${name}-error`} className="mt-1.5 text-sm text-[#f6b3ab]">
                {errors[name]}
              </p>
            )}
          </div>
        ))}
        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-1.5 block text-[0.9375rem] font-medium text-white/90"
          >
            Message <span className="font-normal text-white/70">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Group size, stops, return date or special requests"
            value={draft.message}
            onChange={(event) => change("message", event.target.value)}
            className="field field-dark resize-y"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-gold mt-6 w-full">
        Send Enquiry
      </button>
    </form>
  );
}

interface SuccessMessageProps {
  enquiry: EnquiryDraft;
  onReset: () => void;
}

function SuccessMessage({ enquiry, onReset }: SuccessMessageProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[30rem] flex-col items-start justify-center"
    >
      <CircleCheck className="size-14 text-gold" strokeWidth={1.2} aria-hidden="true" />
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="mt-5 font-display text-2xl leading-tight outline-none sm:text-[1.75rem]"
      >
        Thank you, {enquiry.fullName.trim().split(" ")[0]}
      </h3>
      <p className="mt-3 max-w-md leading-relaxed text-white/80">
        Your enquiry for {enquiry.pickup} to {enquiry.destination} is complete. This is a
        demonstration form, so nothing has been sent yet.
      </p>
      <button type="button" onClick={onReset} className="btn btn-ghost mt-8">
        Start Another Enquiry
      </button>
    </motion.div>
  );
}
