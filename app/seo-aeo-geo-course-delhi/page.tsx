import type { Metadata } from "next";
import { CourseLeadForm } from "@/components/course-lead-form";

// Ad landing page: no site navigation, kept out of search results.
export const metadata: Metadata = {
  title: "SEO, AEO & GEO Course in Delhi | 4 Weeks | ₹5,500",
  description:
    "Learn SEO, AEO and GEO in 4 weeks with live projects in Delhi. Fee ₹5,500. Book your free demo class today.",
  alternates: { canonical: "https://www.brandops.site/seo-aeo-geo-course-delhi" },
  robots: { index: false, follow: false },
};

const weeks = [
  {
    title: "Week 1: SEO Foundations",
    body: "Search intent, keyword research, on-page SEO, and Google Search Console and GA4 basics.",
    project: "Build a keyword map for a real business.",
  },
  {
    title: "Week 2: Technical and Local SEO",
    body: "Site audits, speed, indexing, schema basics, Google Business Profile and local SEO for Delhi businesses.",
    project: "Complete an SEO audit with a fix list.",
  },
  {
    title: "Week 3: AEO and Content That Gets Picked",
    body: "Featured snippets, FAQ and how-to formats, structured data, and writing answer-first content.",
    project: "Rewrite a page to win a snippet-style answer.",
  },
  {
    title: "Week 4: GEO and AI Search",
    body: "How AI tools find and cite sources, building entity and brand authority, and tracking AI visibility. Then you build a 90-day SEO + AEO + GEO roadmap.",
    project: "Final project: present your strategy to the trainer.",
  },
];

const faqs = [
  {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO helps your pages rank on search engines. AEO helps your content become the direct answer. GEO helps AI tools mention and cite your brand.",
  },
  {
    q: "Can beginners join?",
    a: "Yes. Week 1 starts from the basics, and no coding is needed.",
  },
  {
    q: "Is 4 weeks enough?",
    a: "It covers the core skills and gives you real project practice. Mastery comes from continued practice, and we share a post-course practice plan.",
  },
  {
    q: "What is the fee, and is anything extra?",
    a: "The fee is ₹5,500, all-inclusive.",
  },
  {
    q: "Will I get a certificate?",
    a: "Yes, after you complete the projects.",
  },
  {
    q: "Do you offer placement?",
    a: "We offer resume help, interview prep and referrals. We do not guarantee a job.",
  },
];

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export default function SeoAeoGeoCourseDelhiPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "SEO, AEO & GEO Course",
    description:
      "A 4-week course on SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO), with live projects.",
    provider: { "@type": "Organization", name: "BrandOps", url: "https://www.brandops.site" },
    offers: { "@type": "Offer", price: "5500", priceCurrency: "INR" },
    timeRequired: "P4W",
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />

      {/* Hero with lead form above the fold */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
        <div className="space-y-5">
          <h1 className="text-3xl font-bold leading-tight md:text-4xl">
            SEO, AEO &amp; GEO Course in Delhi: Learn to Rank on Google and in AI Answers
          </h1>
          <p className="text-lg text-muted-foreground">
            A 4-week hands-on course with live projects, a certificate and career support. Just ₹5,500.
          </p>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            <li>4 weeks of hands-on training</li>
            <li>Next batch starts 15 January</li>
          </ul>
          {whatsappNumber ? (
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I want to know about the SEO, AEO and GEO course.")}`}
              className="inline-flex items-center rounded-md border border-white/20 px-4 py-2 text-sm font-medium hover:bg-white/5"
            >
              Chat on WhatsApp
            </a>
          ) : null}
        </div>

        <div id="book" className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-5 text-xl font-semibold">Book Your Free Demo Class</h2>
          <CourseLeadForm courseName="SEO, AEO & GEO Course (4 weeks)" />
        </div>
      </section>

      {/* Trust strip (only claims confirmed so far) */}
      <section className="border-y border-white/10 bg-white/5">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-6 text-center text-sm md:grid-cols-3">
          <p>Certificate included</p>
          <p>Next batch: 15 January</p>
          <p>Free demo class before you pay</p>
        </div>
      </section>

      {/* Why this course */}
      <section className="mx-auto max-w-3xl space-y-4 px-5 py-14">
        <h2 className="text-2xl font-bold">People now search differently. Your skills should too.</h2>
        <p className="text-muted-foreground">
          People still use Google. They also ask ChatGPT, Gemini and Perplexity, and read AI Overviews at the top of the
          results. Brands that appear in those answers win the customer.
        </p>
        <p className="text-muted-foreground">This course teaches you to get found in all three places:</p>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong className="text-foreground">SEO</strong> gets your pages ranking in Google search.
          </li>
          <li>
            <strong className="text-foreground">AEO</strong> (Answer Engine Optimization) gets your content picked as the
            direct answer, as in snippets, voice results and &ldquo;People also ask&rdquo;.
          </li>
          <li>
            <strong className="text-foreground">GEO</strong> (Generative Engine Optimization) gets your brand cited and
            recommended by AI tools.
          </li>
        </ul>
      </section>

      {/* Week by week */}
      <section className="mx-auto max-w-3xl space-y-4 px-5 py-10">
        <h2 className="text-2xl font-bold">What you&apos;ll learn: week by week</h2>
        {weeks.map((w) => (
          <details key={w.title} className="rounded-lg border border-white/10 p-5" open={w.title.startsWith("Week 1")}>
            <summary className="cursor-pointer font-semibold">{w.title}</summary>
            <p className="mt-3 text-sm text-muted-foreground">{w.body}</p>
            <p className="mt-2 text-sm italic text-muted-foreground">Project: {w.project}</p>
          </details>
        ))}
      </section>

      {/* What you get */}
      <section className="mx-auto max-w-3xl space-y-3 px-5 py-10">
        <h2 className="text-2xl font-bold">What you get</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Live, hands-on training, not just slides</li>
          <li>3–4 real projects for your portfolio</li>
          <li>SEO, AEO and GEO checklists and templates</li>
          <li>A ChatGPT and AI prompt pack for SEO work</li>
          <li>Certificate of completion</li>
          <li>Resume and LinkedIn review</li>
        </ul>
      </section>

      {/* Who this is for */}
      <section className="mx-auto max-w-3xl space-y-3 px-5 py-10">
        <h2 className="text-2xl font-bold">Who is this for?</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Students and freshers who want a digital marketing career</li>
          <li>Marketers and content writers who want to upskill</li>
          <li>Business owners who want more leads without paying for ads</li>
          <li>Freelancers who want to add SEO and AI search services</li>
        </ul>
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Not for you if</strong> you want overnight rankings or guaranteed jobs. SEO
          takes practice, and this course gives you the skills and projects.
        </p>
      </section>

      {/* Fees */}
      <section className="mx-auto max-w-3xl space-y-3 px-5 py-10">
        <h2 className="text-2xl font-bold">Fees</h2>
        <p className="text-lg font-semibold">₹5,500, all-inclusive</p>
        <a href="#book" className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Book Free Demo and Save My Seat
        </a>
      </section>

      {/* Trainer */}
      <section className="mx-auto max-w-3xl space-y-3 px-5 py-10">
        <h2 className="text-2xl font-bold">Meet your trainer</h2>
        <p className="text-muted-foreground">
          <strong className="text-foreground">Rajesh Kumar</strong>: 18 years in B2B demand generation and SEO. Founder
          of BrandOps.
        </p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl space-y-4 px-5 py-10">
        <h2 className="text-2xl font-bold">FAQs</h2>
        {faqs.map((f) => (
          <details key={f.q} className="rounded-lg border border-white/10 p-5">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-md px-5 pb-28 pt-6">
        <h2 className="mb-2 text-center text-2xl font-bold">Your next batch starts 15 January.</h2>
        <p className="mb-6 text-center text-sm text-muted-foreground">
          Join a free demo class and see how SEO, AEO and GEO work before you commit.
        </p>
        <CourseLeadForm courseName="SEO, AEO & GEO Course (4 weeks)" />
      </section>

      {/* Sticky mobile bar */}
      <a
        href="#book"
        className="fixed inset-x-0 bottom-0 z-50 block bg-primary py-4 text-center text-sm font-semibold text-primary-foreground md:hidden"
      >
        Book Demo
      </a>
    </div>
  );
}
