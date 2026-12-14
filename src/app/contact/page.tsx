import { Mail, MapPin, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/layout/container";
import { SocialLinks } from "@/components/layout/social-links";
import { RiseIn } from "@/components/motion";
import { PageHeader } from "@/components/page-header";
import { SITE } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

type ContactDetail = {
  label: string;
  value: string;
  icon: LucideIcon;
  href?: string;
};

const FORM_ENTRANCE_DELAY_MS = 100;

const CONTACT_DETAILS: ContactDetail[] = [
  { label: "Email", value: SITE.email, icon: Mail, href: `mailto:${SITE.email}` },
  { label: "Location", value: SITE.location, icon: MapPin },
];

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: `Get in touch with ${SITE.name} about gameplay, engine, and multiplayer development.`,
  path: "/contact",
});

function ContactDetailRow({ detail }: { detail: ContactDetail }) {
  const Icon = detail.icon;

  return (
    <div className="flex items-center gap-3">
      <dt className="flex size-10 items-center justify-center rounded-xl border text-brand">
        <Icon className="size-5" />
        <span className="sr-only">{detail.label}</span>
      </dt>
      <dd className="text-sm">
        {detail.href ? (
          <a href={detail.href} className="transition-colors hover:text-brand">
            {detail.value}
          </a>
        ) : (
          <span className="text-muted-foreground">{detail.value}</span>
        )}
      </dd>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Container className="py-16 md:py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
        <RiseIn className="lg:col-span-2">
          <PageHeader
            eyebrow="Contact"
            title="Let's talk"
            lead="A role, project, or collaboration in mind? Send a message."
          />

          <dl className="mt-10 space-y-5">
            {CONTACT_DETAILS.map((detail) => (
              <ContactDetailRow key={detail.label} detail={detail} />
            ))}
          </dl>

          <div className="mt-8">
            <p className="mb-2 text-sm text-muted-foreground">Find me online</p>
            <SocialLinks className="-ml-2" />
          </div>
        </RiseIn>

        <RiseIn delayMs={FORM_ENTRANCE_DELAY_MS} className="lg:col-span-3">
          <div className="rounded-2xl border bg-card p-6 md:p-8">
            <ContactForm />
          </div>
        </RiseIn>
      </div>
    </Container>
  );
}
