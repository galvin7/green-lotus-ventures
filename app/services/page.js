export const metadata = {
  title: "Services & Pricing | Green Lotus Ventures",
};

const SERVICES = [
  {
    name: "AI Workflow Audit",
    price: "$1,500 – $3,000",
    format: "One-time, 2 weeks",
    description:
      "We map your current workflows, identify where AI can save real hours or cut real costs, and hand you a prioritized roadmap ranked by effort vs. payoff. No commitment to build anything — some clients take the roadmap and implement it themselves.",
    goodFor: "Businesses that keep hearing about AI but don't know where to start.",
  },
  {
    name: "Automation Implementation",
    price: "$5,000 – $15,000 project + $1,000–$3,000/mo retainer",
    format: "4–6 week build, then ongoing",
    description:
      "We design, build, and deploy the automation itself — customer intake, reporting, email triage, content workflows — and train your team to run it. The retainer covers monitoring, tuning, and support once it's live.",
    goodFor: "Businesses ready to actually deploy something, not just study the idea.",
  },
  {
    name: "Fractional AI Advisor",
    price: "$2,000 – $8,000 / mo",
    format: "8–20 hrs/month, ongoing",
    description:
      "Ongoing strategic guidance: evaluating AI vendors and tools, overseeing implementation quality, and building your team's own AI fluency over time. This is the option for businesses that want a standing advisor, not a one-off project.",
    goodFor: "Businesses scaling AI use across multiple teams or functions.",
  },
  {
    name: "AI Content & Marketing Engine",
    price: "$2,500 – $4,500 / mo",
    format: "Ongoing, monthly deliverable",
    description:
      "A recurring content production system — blog posts with SEO briefs, social content, email sequences — built and run on AI, reviewed and refined by us before it reaches your audience.",
    goodFor: "Businesses that need consistent content output without hiring in-house.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl text-ink">Services &amp; pricing</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink/70">
          Straightforward engagements, priced up front. Every engagement starts
          with a conversation, not a sales pitch — if AI isn&apos;t the right
          answer for your problem, we&apos;ll tell you.
        </p>
      </div>

      <div className="mt-14 grid gap-8">
        {SERVICES.map((service) => (
          <div
            key={service.name}
            className="grid gap-6 rounded-2xl border border-black/5 bg-white p-8 shadow-sm sm:grid-cols-[1fr_auto] sm:items-start"
          >
            <div>
              <h2 className="font-serif text-2xl text-ink">{service.name}</h2>
              <p className="mt-1 text-sm font-medium text-teal">{service.format}</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/70">
                {service.description}
              </p>
              <p className="mt-4 text-sm text-ink/50">
                <span className="font-medium text-ink/70">Good fit if:</span> {service.goodFor}
              </p>
            </div>
            <div className="sm:text-right">
              <p className="whitespace-nowrap font-serif text-xl text-ink">{service.price}</p>
              <a
                href="/contact"
                className="mt-4 inline-block rounded-full bg-teal px-6 py-2 text-sm font-medium text-white transition hover:bg-teal-dark"
              >
                Ask about this
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl bg-gold-light p-8 text-center">
        <p className="font-serif text-xl text-ink">Not sure which fits?</p>
        <p className="mx-auto mt-2 max-w-lg text-sm text-ink/60">
          Most engagements start with the AI Workflow Audit so both sides know
          exactly what we&apos;d be building before any bigger commitment.
        </p>
      </div>
    </div>
  );
}
