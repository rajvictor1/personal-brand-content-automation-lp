import type { Metadata } from "next";
import { CourseLeadForm } from "@/components/course-lead-form";

// Ad landing page: no site navigation, kept out of search results.
export const metadata: Metadata = {
  title: "SEO Course in Delhi – Learn SEO, AEO & GEO | BrandOps",
  description:
    "A 4-week SEO course in Delhi NCR covering Google search and AI answer engines. Next batch 15 January, fee ₹5,500. Book a free demo class.",
  alternates: { canonical: "https://www.brandops.site/course/seo-course" },
  robots: { index: false, follow: false },
};

const faqs = [
  {
    q: "What is the SEO course about?",
    a: "A 4-week course on search engine optimisation (SEO), answer engine optimisation (AEO) and generative engine optimisation (GEO). You learn how pages rank on Google and get cited in AI answers.",
  },
  {
    q: "Who is this course for?",
    a: "Students and freshers, working marketers, content writers and freelancers, business owners who want SEO skills in-house, and career switchers.",
  },
  {
    q: "How long is the course?",
    a: "4 weeks.",
  },
  {
    q: "What is the fee?",
    a: "₹5,500 for the full course.",
  },
  {
    q: "When does the next batch start?",
    a: "The next batch starts on 15 January.",
  },
  {
    q: "Is there a free demo class?",
    a: "Yes. Book a free demo class from this page. We call you to confirm the time before the class.",
  },
  {
    q: "Do I need prior SEO experience?",
    a: "No. The course starts from the basics. Some experience with the web or content helps, but it is not required.",
  },
  {
    q: "Which tools will I learn?",
    a: "Google Search Console, Google Analytics 4, Ahrefs or Semrush, ChatGPT, Perplexity and Gemini for AI answer research, and schema markup.",
  },
];

const syllabus = [
  {
    week: "Week 1",
    title: "How search works and keyword research",
    topics: ["How Google ranks pages", "Keyword research and search intent", "Setting up Search Console and GA4"],
  },
  {
    week: "Week 2",
    title: "On-page and technical SEO",
    topics: ["Titles, headings and content structure", "Crawling, indexing and site speed", "Schema markup basics"],
  },
  {
    week: "Week 3",
    title: "Content and links",
    topics: ["Writing content that ranks and gets cited", "Link building basics", "Auditing an existing site"],
  },
  {
    week: "Week 4",
    title: "AEO and GEO, plus a live project",
    topics: ["How AI answer engines choose sources", "Structuring pages to be cited", "Project: optimise a real page"],
  },
];

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export default function SeoCoursePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero with lead form above the fold */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
        <div className="space-y-5">
          <p className="text-sm font-medium uppercase tracking-wide text-primary">
            Next batch: 15 January · 4 weeks · ₹5,500
          </p>
          <h1 className="text-3xl font-bold leading-tight md:text-4xl">
            SEO Course in Delhi – Learn SEO, AEO &amp; GEO
          </h1>
          <p className="text-lg text-muted-foreground">
            Learn how pages rank on Google and get cited in AI answers. Start with a free demo class before you pay.
          </p>
          <ul className="space-y-2 text-sm">
            <li>✓ Free demo class before you enrol</li>
            <li>✓ Google Search Console, GA4, Ahrefs or Semrush, AI answer tools and schema</li>
            <li>✓ Taught by an SEO practitioner with 18 years in B2B demand generation</li>
          </ul>
          {whatsappNumber ? (
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi, I want to know about the SEO course demo class.")}`}
              className="inline-flex items-center rounded-md border border-white/20 px-4 py-2 text-sm font-medium hover:bg-white/5"
            >
              Chat on WhatsApp
            </a>
          ) : null}
        </div>

        <div id="book" className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-1 text-xl font-semibold">Book your free demo class</h2>
          <p className="mb-5 text-sm text-muted-foreground">We will call you to confirm the time.</p>
          <CourseLeadForm courseName="SEO Course (4 weeks)" />
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-white/10 bg-white/5">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-6 text-center text-sm md:grid-cols-3">
          <p>18 years in B2B demand generation and SEO</p>
          <p>Live project in week 4</p>
          <p>Free demo class before you pay</p>
        </div>
      </section>

      {/* Explainer */}
      <section className="mx-auto max-w-3xl space-y-4 px-5 py-14">
        <h2 className="text-2xl font-bold">Why SEO is changing: AI Overviews, ChatGPT, Perplexity</h2>
        <p className="text-muted-foreground">
          People now get answers from Google&apos;s AI Overviews, ChatGPT and Perplexity before they click a single link. That changes what it takes to be found. A page still needs to rank, but it also needs to be clear, well structured and trusted enough for an AI tool to quote. Traditional SEO covers the ranking side. Answer engine optimisation (AEO) and generative engine optimisation (GEO) cover the citation side. This course teaches both, so you can plan for search results and for AI answers together.
        </p>
      </section>

      {/* Course details */}
      <section className="mx-auto max-w-6xl px-5 py-6">
        <h2 className="mb-6 text-2xl font-bold">Course details</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-white/10 p-5">
            <p className="text-sm text-muted-foreground">Duration</p>
            <p className="text-lg font-semibold">4 weeks</p>
          </div>
          <div className="rounded-lg border border-white/10 p-5">
            <p className="text-sm text-muted-foreground">Fee</p>
            <p className="text-lg font-semibold">₹5,500</p>
          </div>
          <div className="rounded-lg border border-white/10 p-5">
            <p className="text-sm text-muted-foreground">Next batch</p>
            <p className="text-lg font-semibold">15 January</p>
          </div>
        </div>
      </section>

      {/* Syllabus */}
      <section className="mx-auto max-w-3xl space-y-4 px-5 py-10">
        <h2 className="text-2xl font-bold">Syllabus by week</h2>
        {syllabus.map((item) => (
          <details key={item.week} className="rounded-lg border border-white/10 p-5" open={item.week === "Week 1"}>
            <summary className="cursor-pointer font-semibold">
              {item.week}: {item.title}
            </summary>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {item.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </details>
        ))}
      </section>

      {/* Tools and audience */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-2xl font-bold">Tools you will use</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Google Search Console</li>
            <li>Google Analytics 4</li>
            <li>Ahrefs or Semrush</li>
            <li>ChatGPT, Perplexity and Gemini for AI answer research</li>
            <li>Schema markup</li>
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-bold">Who it&apos;s for</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Students and freshers</li>
            <li>Working marketers, content writers and freelancers</li>
            <li>Business owners and agencies who want in-house SEO</li>
            <li>Career switchers</li>
          </ul>
        </div>
      </section>

      {/* Trainer */}
      <section className="mx-auto max-w-3xl space-y-3 px-5 py-10">
        <h2 className="text-2xl font-bold">Your trainer</h2>
        <p className="text-muted-foreground">
          Rajesh Kumar is an independent SEO and marketing trainer with 18 years in B2B demand generation, go-to-market and AI-driven marketing. He is the founder of BrandOps.
        </p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl space-y-4 px-5 py-10">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        {faqs.map((f) => (
          <details key={f.q} className="rounded-lg border border-white/10 p-5">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-md px-5 pb-28 pt-6">
        <h2 className="mb-4 text-center text-2xl font-bold">Book your free demo class</h2>
        <CourseLeadForm courseName="SEO Course (4 weeks)" />
      </section>

      {/* Sticky CTA on mobile */}
      <a
        href="#book"
        className="fixed inset-x-0 bottom-0 z-50 block bg-primary py-4 text-center text-sm font-semibold text-primary-foreground md:hidden"
      >
        Book a free demo class
      </a>
    </div>
  );
}
