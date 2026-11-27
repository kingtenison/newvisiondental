import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PrivacyTOC } from "./PrivacyTOC";

const SITE_URL = "https://www.newvisiondentalclinic.com";
const LAST_UPDATED = "27 November 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How New Vision Dental Clinic collects, uses, shares and protects your personal and health information across our website, online booking and patient portal.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
  openGraph: {
    title: "Privacy Policy | New Vision Dental Clinic",
    description:
      "How New Vision Dental Clinic collects, uses, shares and protects your personal and health information.",
    url: `${SITE_URL}/privacy-policy`,
    siteName: "New Vision Dental Clinic",
    locale: "en_GH",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const TOC_ITEMS = [
  { id: "who-we-are", label: "Who we are" },
  { id: "scope", label: "Scope of this policy" },
  { id: "information-we-collect", label: "Information we collect" },
  { id: "how-we-collect", label: "How we collect it" },
  { id: "how-we-use", label: "How we use it" },
  { id: "legal-bases", label: "Our legal bases" },
  { id: "sharing", label: "When we share information" },
  { id: "international-transfers", label: "International transfers" },
  { id: "retention", label: "How long we keep it" },
  { id: "security", label: "How we protect it" },
  { id: "your-rights", label: "Your rights" },
  { id: "children", label: "Children & family accounts" },
  { id: "marketing", label: "Marketing & messages" },
  { id: "third-party-links", label: "Third-party links" },
  { id: "changes", label: "Changes to this policy" },
  { id: "contact-us", label: "How to contact us" },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="rounded-[1.5rem] border border-gray-100 bg-white p-6 shadow-xl shadow-black/5 sm:p-8 md:p-10">
        <div className="article-content legal-section">
          <h2>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "PrivacyPolicy",
        "@id": `${SITE_URL}/privacy-policy#policy`,
        url: `${SITE_URL}/privacy-policy`,
        name: "Privacy Policy — New Vision Dental Clinic",
        description:
          "How New Vision Dental Clinic collects, uses, shares and protects personal and health information.",
        datePublished: "2026-11-27",
        dateModified: "2026-11-27",
        inLanguage: "en-GH",
        publisher: {
          "@type": "DentalClinic",
          "@id": `${SITE_URL}/#organization`,
          name: "New Vision Dental Clinic",
          url: SITE_URL,
          email: "newvisiondentalclinic@gmail.com",
          telephone: "+233257091176",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/privacy-policy#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Privacy Policy",
            item: `${SITE_URL}/privacy-policy`,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen w-full bg-[#F2F4F8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1A4FAD] via-[#0D2A60] to-[#00C8E8] pt-28 pb-14 md:pt-36 md:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, #E8B830 1px, transparent 1px)", backgroundSize: "26px 26px" }} />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E8B830]/15 blur-3xl" />

        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-[#E8B830]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8B830] backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5" />
              Legal &amp; Privacy
            </span>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              How New Vision Dental Clinic collects, uses, shares and protects your
              personal and health information across our website, online booking
              and patient portal.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-white/60">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">
                <Calendar className="h-4 w-4 text-[#E8B830]" />
                Last updated {LAST_UPDATED}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">
                <Lock className="h-4 w-4 text-[#00C8E8]" />
                Your data, your rights
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto w-full max-w-6xl px-4 py-10 pb-24 sm:px-6 lg:px-8 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
          <aside>
            <PrivacyTOC items={TOC_ITEMS} />
          </aside>

          <div className="min-w-0 space-y-6">
            {/* Plain-language summary */}
            <div className="rounded-[1.5rem] border border-[#1A4FAD]/10 bg-gradient-to-br from-[#F6FAFF] to-white p-6 shadow-xl shadow-black/5 sm:p-8">
              <h2 className="text-lg font-bold text-[#1A4FAD]">The short version</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  "We only collect what we need to provide dental care and run our services.",
                  "We never sell or rent your personal information.",
                  "You can ask to access, correct or delete your information.",
                  "Health information is treated as sensitive and kept confidential.",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00C8E8]" />
                    <p className="text-sm leading-relaxed text-gray-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <Section id="who-we-are" title="1. Who we are">
              <p>
                New Vision Dental Clinic (&ldquo;we&rdquo;, &ldquo;us&rdquo; or
                &ldquo;our&rdquo;) is a dental practice with three branches in
                Accra, Ghana. We are the data controller responsible for the
                personal information described in this policy.
              </p>
              <p>Our branches are located at:</p>
              <ul>
                <li>
                  <strong>North Legon:</strong> Agbogba Road, North Legon, Accra
                </li>
                <li>
                  <strong>Ashaley Botwe:</strong> School Junction, Ashaley Botwe,
                  Accra
                </li>
                <li>
                  <strong>ACP Estate:</strong> ACP Estate Junction, Kwabenya, Accra
                </li>
              </ul>
              <p>
                You can reach our privacy team at{" "}
                <a href="mailto:newvisiondentalclinic@gmail.com">
                  newvisiondentalclinic@gmail.com
                </a>{" "}
                or call{" "}
                <a href="tel:+233257091176">+233 25 709 1176</a>.
              </p>
            </Section>

            <Section id="scope" title="2. Scope of this policy">
              <p>
                This policy applies when you use{" "}
                <a href={SITE_URL}>www.newvisiondentalclinic.com</a>, book an
                appointment online, create a patient portal account, contact us by
                phone, email or WhatsApp, or interact with our social media pages.
                It also explains how we handle information collected during your
                dental care.
              </p>
              <p>
                It does not apply to third-party websites or apps we link to, such
                as our external booking system, Google Maps, WhatsApp or social
                media platforms. Those services have their own privacy policies.
              </p>
              <p>
                This policy is separate from the clinical consent and treatment
                information we give you before dental treatment. It does not limit
                any rights you have under the Ghana Data Protection Act, 2012 (Act
                843) or other applicable law.
              </p>
            </Section>

            <Section
              id="information-we-collect"
              title="3. Information we collect"
            >
              <h3>Information you give us</h3>
              <p>
                When you enquire, book an appointment, register for the patient
                portal or visit a branch, you may give us:
              </p>
              <ul>
                <li>Your name, phone number, email address and date of birth</li>
                <li>Your preferred branch, dentist, service, date and time</li>
                <li>
                  Notes, messages or reason for your visit, including symptoms you
                  choose to describe
                </li>
                <li>
                  Account details such as your name, email address and password
                </li>
                <li>
                  Insurance or billing details, if you choose to provide them
                </li>
              </ul>

              <h3>Health information</h3>
              <p>
                To provide safe dental care, we may collect and create health
                information, including your dental and medical history, allergies,
                medications, examination findings, treatment notes, X-rays,
                clinical photographs and other records. This is sensitive personal
                data under Ghanaian law and special category data under the GDPR
                where it applies.
              </p>

              <h3>Information collected automatically</h3>
              <p>
                When you use our website, we and our service providers may collect
                technical information such as your IP address, device and browser
                type, operating system, pages viewed, referring page, approximate
                location and the date and time of your visit. We use this to keep
                the site secure, diagnose problems and understand how people use
                our content.
              </p>

              <h3>Communications</h3>
              <p>
                If you contact us by phone, email, WhatsApp, social media or the
                website, we may keep a record of that conversation so we can
                respond, follow up and maintain accurate records.
              </p>

              <h3>Payments and billing</h3>
              <p>
                We may keep invoices, receipts and insurance claim records. We do
                not collect or store full payment card numbers on this website.
                Card payments, where offered, are handled by the relevant payment
                provider or at the clinic.
              </p>
            </Section>

            <Section id="how-we-collect" title="4. How we collect information">
              <ul>
                <li>
                  <strong>Directly from you:</strong> when you fill in a form,
                  book online, create an account, call, message us, visit a branch
                  or complete patient registration.
                </li>
                <li>
                  <strong>Automatically:</strong> through cookies, analytics,
                  server logs and similar technologies when you use our website.
                </li>
                <li>
                  <strong>From other people:</strong> from a parent or guardian,
                  a referring dentist, your insurer, our booking provider or our
                  practice-management system, where this is necessary for your
                  care or the service you have asked for.
                </li>
              </ul>
            </Section>

            <Section id="how-we-use" title="5. How we use your information">
              <p>We use personal information to:</p>
              <ul>
                <li>Provide dental care and maintain accurate clinical records</li>
                <li>
                  Schedule, confirm, reschedule and remind you about appointments
                </li>
                <li>Create and manage your patient portal account</li>
                <li>Respond to enquiries, requests and complaints</li>
                <li>Process payments, invoices and insurance claims</li>
                <li>Operate, secure, troubleshoot and improve our website</li>
                <li>
                  Understand which content is useful and improve our services
                </li>
                <li>
                  Send service updates and, where permitted, relevant marketing
                  messages
                </li>
                <li>
                  Comply with legal, tax, regulatory and professional obligations
                </li>
                <li>
                  Protect the safety, rights and security of our patients, staff
                  and clinic
                </li>
                <li>
                  Carry out quality assurance, auditing and staff training, using
                  de-identified information where practicable
                </li>
              </ul>
              <p>
                We do not use automated decision-making to make decisions about
                your dental care.
              </p>
            </Section>

            <Section id="legal-bases" title="6. Our legal bases">
              <p>
                Under the Ghana Data Protection Act, 2012 (Act 843), and the GDPR
                or UK GDPR where it applies, we rely on one or more of the
                following legal bases:
              </p>
              <ul>
                <li>
                  <strong>Consent:</strong> for marketing, non-essential cookies
                  and, where required, the processing of health information. You
                  can withdraw consent at any time.
                </li>
                <li>
                  <strong>Contract or steps before a contract:</strong> to arrange
                  and provide appointments, dental services and your patient
                  portal account.
                </li>
                <li>
                  <strong>Legal obligation:</strong> to keep medical, tax and
                  business records and to respond to lawful requests.
                </li>
                <li>
                  <strong>Vital interests:</strong> in an emergency where you or
                  someone else is at risk.
                </li>
                <li>
                  <strong>Legitimate interests:</strong> to run and secure our
                  website, prevent fraud, improve our services and communicate
                  with you, balanced against your rights and freedoms.
                </li>
                <li>
                  <strong>Explicit consent:</strong> for sensitive health
                  information where the law requires it.
                </li>
              </ul>
              <p>
                Withdrawing consent does not affect processing that happened
                before you withdrew it, or processing that relies on another legal
                basis.
              </p>
            </Section>

            <Section id="sharing" title="7. When we share information">
              <p>
                We do not sell or rent your personal information. We share it only
                where necessary, with:
              </p>
              <ul>
                <li>
                  <strong>Technology providers</strong> who help us run the
                  website and services, including Supabase (database and patient
                  accounts), Vercel (hosting and analytics), Cloudinary (image
                  hosting), Google (analytics, maps and fonts), Elfsight (reviews
                  widget), DentalTalk (online booking) and Oasis (practice
                  management).
                </li>
                <li>
                  <strong>Dental professionals and laboratories</strong> involved
                  in your care, on a need-to-know basis.
                </li>
                <li>
                  <strong>Referring dentists and specialists</strong> where you
                  have asked us to share information or where it is necessary for
                  your care.
                </li>
                <li>
                  <strong>Insurers, employers or schemes</strong> only where you
                  have asked us to bill them or have given consent.
                </li>
                <li>
                  <strong>Professional advisers and insurers</strong> such as
                  lawyers, auditors and indemnity insurers, subject to
                  confidentiality.
                </li>
                <li>
                  <strong>Regulators, courts and authorities</strong> where
                  required by law, a court order or a lawful request, or to
                  protect someone&rsquo;s safety.
                </li>
                <li>
                  <strong>A successor organisation</strong> if our practice is
                  merged, acquired or reorganised, with appropriate safeguards.
                </li>
              </ul>
              <p>
                Service providers act on our instructions and are required to keep
                information confidential and secure.
              </p>
            </Section>

            <Section
              id="international-transfers"
              title="8. International transfers"
            >
              <p>
                Some of our service providers may store or process information
                outside Ghana, including in the United States and the European
                Union. Where information is transferred internationally, we take
                steps to ensure it receives an appropriate level of protection,
                including contractual safeguards and security measures. Contact us
                if you would like more information about these safeguards.
              </p>
            </Section>

            <Section id="retention" title="9. How long we keep information">
              <p>We keep personal information only for as long as we need it:</p>
              <ul>
                <li>
                  <strong>Enquiries:</strong> normally up to 24 months after the
                  matter is resolved.
                </li>
                <li>
                  <strong>Patient portal accounts:</strong> while your account is
                  active and for a reasonable period after it is closed.
                </li>
                <li>
                  <strong>Clinical and appointment records:</strong> for the period
                  required by Ghanaian healthcare record-keeping rules, our
                  professional obligations and our indemnity insurers. This is
                  often several years after your last visit and may be longer for
                  minors or where there is a legal claim.
                </li>
                <li>
                  <strong>Financial records:</strong> for the period required by
                  tax and accounting law.
                </li>
                <li>
                  <strong>Analytics:</strong> according to our Google Analytics
                  settings, generally no longer than 14 months.
                </li>
                <li>
                  <strong>Marketing preferences:</strong> until you opt out, plus a
                  short period to record your choice.
                </li>
              </ul>
              <p>
                When information is no longer needed, we delete it or anonymise it
                so it can no longer identify you.
              </p>
            </Section>

            <Section id="security" title="10. How we protect information">
              <p>
                We use appropriate technical and organisational measures to protect
                personal information, including encrypted connections (HTTPS),
                access controls, authentication, role-based permissions, secure
                hosting, backups and staff confidentiality obligations.
              </p>
              <p>
                No method of transmission or storage is completely secure. If we
                become aware of a breach that is likely to affect your rights, we
                will notify the relevant authority and affected individuals as
                required by law.
              </p>
            </Section>

            <Section id="your-rights" title="11. Your rights">
              <p>
                Subject to applicable law and our professional record-keeping
                obligations, you have the right to:
              </p>
              <ul>
                <li>Ask whether we hold your information and request a copy</li>
                <li>Ask us to correct inaccurate or incomplete information</li>
                <li>
                  Ask us to delete information that we no longer need or are not
                  required to keep
                </li>
                <li>Ask us to restrict or object to certain processing</li>
                <li>
                  Request portability of information you provided, where
                  applicable
                </li>
                <li>Withdraw consent at any time</li>
                <li>Object to direct marketing at any time</li>
                <li>
                  Complain to the Ghana Data Protection Commission or your local
                  supervisory authority
                </li>
              </ul>
              <p>
                To exercise a right, email{" "}
                <a href="mailto:newvisiondentalclinic@gmail.com?subject=Privacy%20Request">
                  newvisiondentalclinic@gmail.com
                </a>{" "}
                with the subject &ldquo;Privacy Request&rdquo;. We may ask you to
                verify your identity before we act. We will respond within 30 days
                or the period required by law. Requests are normally free, but we
                may charge a reasonable fee or refuse manifestly unfounded or
                excessive requests.
              </p>
              <p>
                Some information cannot be deleted immediately because we must keep
                clinical records for safety, legal or professional reasons. Where
                that applies, we will explain why.
              </p>
            </Section>

            <Section id="children" title="12. Children and family accounts">
              <p>
                We provide dental care to children with the consent of a parent or
                guardian. A parent or guardian should manage appointments and
                portal access for anyone under 18. We do not knowingly create
                online accounts for children under 13. If you believe a child has
                given us personal information without appropriate consent, contact
                us and we will take appropriate steps to delete it.
              </p>
            </Section>

            <Section id="marketing" title="13. Marketing and messages">
              <p>
                Appointment confirmations, reminders and service messages are part
                of your care and are not marketing. We send marketing messages only
                where we have a lawful basis to do so. You can opt out at any time
                by using the unsubscribe link in an email, replying STOP to a
                WhatsApp message, or contacting us. We may still send essential
                service messages about your appointments or care.
              </p>
            </Section>

            <Section id="third-party-links" title="14. Third-party links and widgets">
              <p>
                Our website links to and embeds services operated by other
                companies, including our online booking system, Google Maps,
                Elfsight reviews and social media platforms. We do not control
                their privacy practices. We encourage you to read their privacy
                policies before providing personal information. A link does not
                mean we endorse that organisation&rsquo;s content or practices.
              </p>
            </Section>

            <Section id="changes" title="15. Changes to this policy">
              <p>
                We may update this policy from time to time to reflect changes in
                our services, technology or legal obligations. We will post the
                updated version on this page and change the &ldquo;last
                updated&rdquo; date. Where changes are material, we will take
                reasonable steps to notify you, such as a prominent notice on the
                website or an email where appropriate.
              </p>
            </Section>

            <Section id="contact-us" title="16. How to contact us">
              <p>
                For questions, requests or concerns about privacy, please contact
                us:
              </p>
              <div className="not-prose mt-5 grid gap-3 sm:grid-cols-2">
                <a
                  href="mailto:newvisiondentalclinic@gmail.com"
                  className="flex items-start gap-3 rounded-xl border border-gray-100 bg-[#F8FAFD] p-4 transition-colors hover:border-[#1A4FAD]/25"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1A4FAD]" />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Email
                    </span>
                    <span className="text-sm font-medium text-[#1A4FAD]">
                      newvisiondentalclinic@gmail.com
                    </span>
                  </span>
                </a>
                <a
                  href="tel:+233257091176"
                  className="flex items-start gap-3 rounded-xl border border-gray-100 bg-[#F8FAFD] p-4 transition-colors hover:border-[#1A4FAD]/25"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1A4FAD]" />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Phone
                    </span>
                    <span className="text-sm font-medium text-[#1A4FAD]">
                      +233 25 709 1176
                    </span>
                  </span>
                </a>
              </div>

              <div className="not-prose mt-3 flex items-start gap-3 rounded-xl border border-gray-100 bg-[#F8FAFD] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1A4FAD]" />
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Branches
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">
                    North Legon: Agbogba Road · Ashaley Botwe: School Junction ·
                    ACP Estate: Kwabenya Junction, Accra, Ghana
                  </p>
                </div>
              </div>

              <p className="mt-6">
                If you are not satisfied with our response, you can complain to the{" "}
                <a
                  href="https://www.dataprotection.org.gh/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ghana Data Protection Commission
                </a>
                . If you live in the EU, UK or another jurisdiction with a data
                protection authority, you may also complain to your local
                authority. We would appreciate the chance to resolve your concern
                first.
              </p>

              <div className="not-prose mt-8 flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A4FAD] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163E8A]"
                >
                  Contact the clinic
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/book"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1A4FAD]/15 bg-white px-6 py-3 text-sm font-semibold text-[#1A4FAD] transition-colors hover:border-[#1A4FAD]/30"
                >
                  Book an appointment
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Section>

            <p className="px-1 text-center text-xs text-gray-400">
              This policy is provided for transparency and does not replace
              clinical consent or legal advice. Last updated {LAST_UPDATED}.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
