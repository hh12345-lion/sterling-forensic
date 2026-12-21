import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { SITE_EMAIL } from "@/lib/site-config";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: "Contact Sterling Forensic | UK Forensic Accounting",
  description:
    "Contact Sterling Forensic to discuss a forensic accounting instruction. Expert witness, disputes, valuations, and loss and damages quantification.",
  path: "/contact",
});

export default function ContactPage() {  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <PageHero
        title="Contact Sterling Forensic"
        subtitle="Send a brief enquiry. We aim to respond within one working day."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)]">
          <div>
            <ContactForm />
          </div>
          <aside>
            <div className="border border-border bg-white p-5 shadow-panel">
              <h2 className="font-heading text-lg text-primary">Direct contact</h2>
              <p className="mt-3 text-sm text-body">
                Prefer email? Write to us directly.
              </p>
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="mt-3 block break-all text-sm font-semibold text-highlight transition-colors hover:text-highlight-hover"
              >
                {SITE_EMAIL}
              </a>
            </div>
          </aside>
        </div>
      </Section>

      {/* Added copy: the contact page was thin (136 words). */}
      <Section alt>
        <div className="max-w-3xl space-y-4">
          <h2 className="font-heading text-2xl text-primary">What to include in an enquiry</h2>
          <p className="text-body">
            A short summary is enough for a first message: the type of dispute or matter, the parties involved, the court or
            forum, and any deadlines for exchange of expert evidence or trial. Let us know whether you are considering a
            party-appointed expert or a single joint expert, and roughly what period the analysis needs to cover.
          </p>
          <p className="text-body">
            We use this to check for conflicts and to confirm whether the matter falls within our expertise before discussing
            scope and fees. Please do not send client documents with a first enquiry; we will ask for the records the work
            needs once the scope is agreed.
          </p>
        </div>
      </Section>
    </>
  );
}
