"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Mail, Loader2 } from "lucide-react";
import type { Ui } from "@/types/content";
import { Reveal } from "@/components/motion/Reveal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";

const FORM_NAME = "contact";

const emptyForm: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  type: "",
  budget: "",
  message: "",
  consent: false,
};

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
    .join("&");
}

export function ContactSection({ ui }: { ui: Ui }) {
  const { toast } = useToast();
  const [form, setForm] = useState<ContactFormValues>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const setField = <K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): FieldErrors => {
    const result = contactFormSchema.safeParse(form);
    if (result.success) return {};
    const fe: FieldErrors = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof ContactFormValues;
      if (field === "name") fe.name = ui.errName;
      else if (field === "email") fe.email = ui.errEmail;
      else if (field === "message") fe.message = ui.errMessage;
      else if (field === "consent") fe.consent = ui.errConsent;
    }
    return fe;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fe = validate();
    if (Object.keys(fe).length) {
      setErrors(fe);
      toast("error", ui.fErr);
      return;
    }
    setStatus("loading");
    try {
      await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": FORM_NAME,
          name: form.name,
          email: form.email,
          company: form.company,
          type: form.type,
          budget: form.budget,
          message: form.message,
          consent: form.consent ? "yes" : "no",
        }),
      });
      setStatus("success");
      setForm(emptyForm);
      toast("success", ui.fSuccess);
    } catch {
      setStatus("idle");
      toast("error", ui.fErr);
    }
  };

  return (
    <section id="contact" className="border-t border-border bg-bg-2 px-6 py-[clamp(64px,8vw,108px)]">
      <div className="mx-auto grid max-w-[1100px] items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <p className="mb-3.5 font-mono text-[12.5px] uppercase tracking-[0.16em] text-accent-strong">
            {ui.contactKicker}
          </p>
          <h2 className="text-balance font-display text-[clamp(28px,3.4vw,40px)] font-bold leading-[1.12] tracking-tight">
            {ui.contactTitle}
          </h2>
          <p className="mb-7 mt-4 text-pretty text-[17px] text-text-2">{ui.contactSub}</p>
          <a
            href={`mailto:${ui.contactEmail}`}
            className="flex items-center gap-3.5 rounded-[13px] border border-border bg-surface px-[18px] py-[15px] transition-all hover:translate-x-[3px] hover:border-accent"
          >
            <span className="grid h-10 w-10 place-items-center rounded-[11px] bg-accent-soft text-accent-strong">
              <Mail size={20} strokeWidth={1.7} />
            </span>
            <span>
              <span className="block text-xs text-text-3">{ui.fallbackLabel}</span>
              <span className="text-[14.5px] font-semibold">{ui.contactEmail}</span>
            </span>
          </a>
        </Reveal>

        <Reveal delay={0.08} className="overflow-hidden rounded-[20px] border border-border bg-surface shadow-ds">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="px-9 py-14 text-center"
              >
                <div className="mx-auto mb-[22px] grid h-16 w-16 place-items-center rounded-[18px] bg-accent-soft">
                  <Check size={32} strokeWidth={2.2} className="text-accent-strong" />
                </div>
                <h3 className="mb-2.5 font-display text-[22px] font-bold">{ui.fSuccessTitle}</h3>
                <p className="mx-auto max-w-[360px] text-[15.5px] leading-[1.6] text-text-2">
                  {ui.fSuccess}
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                name={FORM_NAME}
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={onSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-[18px] p-[30px]"
              >
                {/* Netlify hidden fields */}
                <input type="hidden" name="form-name" value={FORM_NAME} />
                <p className="hidden">
                  <label>
                    Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-[7px]">
                    <Label htmlFor="cf-name">{ui.fName}</Label>
                    <Input
                      id="cf-name"
                      name="name"
                      value={form.name}
                      onChange={(e) => setField("name", e.target.value)}
                      placeholder={ui.fNamePh}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <FieldError>{errors.name}</FieldError>}
                  </div>
                  <div className="flex flex-col gap-[7px]">
                    <Label htmlFor="cf-email">{ui.fEmail}</Label>
                    <Input
                      id="cf-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setField("email", e.target.value)}
                      placeholder={ui.fEmailPh}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <FieldError>{errors.email}</FieldError>}
                  </div>
                </div>

                <div className="flex flex-col gap-[7px]">
                  <Label htmlFor="cf-company">{ui.fCompany}</Label>
                  <Input
                    id="cf-company"
                    name="company"
                    value={form.company}
                    onChange={(e) => setField("company", e.target.value)}
                    placeholder={ui.fCompanyPh}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-[7px]">
                    <Label htmlFor="cf-type">{ui.fType}</Label>
                    <Select
                      id="cf-type"
                      name="type"
                      value={form.type}
                      onChange={(e) => setField("type", e.target.value)}
                    >
                      <option value="">{ui.fSelect}</option>
                      {ui.types.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="flex flex-col gap-[7px]">
                    <Label htmlFor="cf-budget">{ui.fBudget}</Label>
                    <Select
                      id="cf-budget"
                      name="budget"
                      value={form.budget}
                      onChange={(e) => setField("budget", e.target.value)}
                    >
                      <option value="">{ui.fSelect}</option>
                      {ui.budgets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>

                <div className="flex flex-col gap-[7px]">
                  <Label htmlFor="cf-message">{ui.fMessage}</Label>
                  <Textarea
                    id="cf-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setField("message", e.target.value)}
                    placeholder={ui.fMessagePh}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && <FieldError>{errors.message}</FieldError>}
                </div>

                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={(e) => setField("consent", e.target.checked)}
                    className="mt-[3px] h-[18px] w-[18px] flex-shrink-0 accent-[var(--accent)]"
                  />
                  <span className="text-[13px] leading-[1.5] text-text-2">{ui.fConsent}</span>
                </label>
                {errors.consent && <FieldError className="-mt-2">{errors.consent}</FieldError>}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="relative flex h-[52px] items-center justify-center gap-2.5 overflow-hidden rounded-[13px] bg-accent text-base font-semibold text-on-accent shadow-ds-sm transition-all hover:-translate-y-0.5 hover:bg-accent-strong hover:shadow-ds disabled:pointer-events-none disabled:opacity-80"
                >
                  {status === "loading" && <Loader2 size={18} className="animate-spin" />}
                  {status === "loading" ? ui.fSending : ui.fSubmit}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

function FieldError({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={"text-xs text-[oklch(0.6_0.18_25)] " + (className ?? "")}>{children}</span>
  );
}
