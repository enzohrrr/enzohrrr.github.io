"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useTransition, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/data/site";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type VisibleFieldName = "name" | "email" | "subject" | "message";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const SUCCESS_MESSAGE = "Thanks! Your message has been sent.";
const FAILURE_MESSAGE = "Something went wrong. Please try again.";
const NOT_CONFIGURED_MESSAGE = `Email isn't configured yet. Please reach me at ${SITE.email}.`;

const EMPTY_FORM_VALUES: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

function getErrorId(fieldName: VisibleFieldName): string {
  return `${fieldName}-error`;
}

async function sendMessage(values: ContactFormValues): Promise<boolean> {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      name: values.name,
      email: values.email,
      subject: `[Portfolio] ${values.subject}`,
      message: values.message,
      from_name: "Portfolio Contact",
    }),
  });

  const result: { success?: boolean } = await response.json();
  return Boolean(result.success);
}

function Field({
  name,
  label,
  error,
  children,
}: {
  name: VisibleFieldName;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <div className="mt-2">{children}</div>
      <p
        id={getErrorId(name)}
        role={error ? "alert" : undefined}
        className={cn(
          "mt-1 min-h-5 text-sm text-destructive transition-opacity",
          error ? "opacity-100" : "opacity-0"
        )}
      >
        {error}
      </p>
    </div>
  );
}

export function ContactForm() {
  const [isSending, startSending] = useTransition();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: EMPTY_FORM_VALUES,
  });

  const getFieldProps = (name: VisibleFieldName) => ({
    id: name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": getErrorId(name),
    ...register(name),
  });

  const confirmSent = () => {
    toast.success(SUCCESS_MESSAGE);
    reset();
  };

  const submitMessage = (values: ContactFormValues) => {
    const isSpam = Boolean(values.company);
    if (isSpam) return confirmSent();

    if (!WEB3FORMS_ACCESS_KEY) {
      toast.error(NOT_CONFIGURED_MESSAGE);
      return;
    }

    startSending(async () => {
      const isSent = await sendMessage(values).catch(() => false);

      if (isSent) confirmSent();
      else toast.error(FAILURE_MESSAGE);
    });
  };

  return (
    <form onSubmit={handleSubmit(submitMessage)} className="space-y-1" noValidate>
      <div className="sr-only" aria-hidden>
        <Label htmlFor="company">Company</Label>
        <Input
          id="company"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <div className="grid gap-x-5 gap-y-1 sm:grid-cols-2">
        <Field name="name" label="Name" error={errors.name?.message}>
          <Input
            placeholder="Jane Doe"
            autoComplete="name"
            {...getFieldProps("name")}
          />
        </Field>

        <Field name="email" label="Email" error={errors.email?.message}>
          <Input
            type="email"
            placeholder="jane@studio.com"
            autoComplete="email"
            {...getFieldProps("email")}
          />
        </Field>
      </div>

      <Field name="subject" label="Subject" error={errors.subject?.message}>
        <Input placeholder="Let's work together" {...getFieldProps("subject")} />
      </Field>

      <Field name="message" label="Message" error={errors.message?.message}>
        <Textarea
          rows={6}
          placeholder="Tell me about your project, team, or role…"
          {...getFieldProps("message")}
        />
      </Field>

      <Button type="submit" size="lg" disabled={isSending}>
        <Send className="size-4" />
        {isSending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
