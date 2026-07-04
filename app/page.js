import Link from "next/link";

const SERVICES_TEASER = [
  {
    name: "AI Workflow Audit",
    blurb: "A focused 2-week audit of where AI can save real hours in your operation, with a prioritized roadmap.",
    price: "$1,500 – $3,000",
  },
  {
    name: "Automation Implementation",
    blurb: "We build and deploy the automation — email triage, reporting, customer intake — and train your team on it.",
    price: "$5,000 – $15,000",
  },
  {
    name: "Fractional AI Advisor",
    blurb: "Ongoing strategic guidance: vendor evaluation, implementation oversight, and team upskilling.",
    price: "$2,000 – $8,000 / mo",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28">
        <div className="max-w-2xl">
          <p className="mb-5 inline-block rounded-full bg-forest-light px-4 py-1 text-sm font-medium text-forest">
            AI Strategy &amp; Implementation
          </p>
          <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">
            AI that pays for itself, not AI for its own sake.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">
            Green Lotus Ventures helps growing businesses cut through AI hype and
            adopt the handful of tools and workflows that actually save time,
            cut costs, and reduce human error — without a six-month enterprise
            rollout.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-teal px-7 py-3 text-sm font-medium text-white transition hover:bg-teal-dark"
            >
              Book a free readiness call
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-ink/15 px-7 py-3 text-sm font-medium text-ink transition hover:border-teal hover:text-teal"
            >
              See services &amp; pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-black/5 bg-teal-light/60">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-serif text-2xl text-ink">Built for businesses that need results, not R&amp;D</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            <div>
              <p className="font-serif text-3xl text-teal">25–1,000</p>
              <p className="mt-2 text-sm text-ink/60">Employee range we work best with</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-teal">2–4 weeks</p>
              <p className="mt-2 text-sm text-ink/60">Typical time to a working automation</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-teal">Vendor-neutral</p>
              <p className="mt-2 text-sm text-ink/60">We recommend what fits, not what we're paid to sell</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 flex items-end justify-between">
          <h2 className="font-serif text-2xl text-ink">How we work together</h2>
          <Link href="/services" className="text-sm font-medium text-teal hover:underline">
            View all services &rarr;
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {SERVICES_TEASER.map((service) => (
            <div key={service.name} className="rounded-2xl border border-black/5 bg-white p-7 shadow-sm">
              <h3 className="font-serif text-lg text-ink">{service.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{service.blurb}</p>
              <p className="mt-5 text-sm font-medium text-teal">{service.price}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="font-serif text-2xl text-white">Not sure where to start?</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            A 20-minute call is enough to tell you whether AI can meaningfully help
            your business right now — and where to start if it can.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-gold px-7 py-3 text-sm font-medium text-ink transition hover:brightness-95"
          >
            Book a free readiness call
          </Link>
        </div>
      </section>
    </>
  );
}
