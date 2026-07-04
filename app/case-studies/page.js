export const metadata = {
  title: "Case Studies | Green Lotus Ventures",
};

const PLACEHOLDER_STUDIES = [
  {
    industry: "Professional services",
    challenge: "Manual client intake ate 6+ hours a week of admin time.",
    approach: "Automated intake form → CRM → welcome sequence, built in 3 weeks.",
    result: "[Result pending — add real numbers once this engagement is complete]",
  },
  {
    industry: "Retail / e-commerce",
    challenge: "Customer support team answered the same 15 questions on repeat.",
    approach: "AI-assisted support triage with human escalation for edge cases.",
    result: "[Result pending — add real numbers once this engagement is complete]",
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <h1 className="font-serif text-4xl text-ink">Case studies</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink/70">
          We&apos;re early — these are the kinds of engagements we take on, shown
          as templates. Real client results will replace these as engagements
          complete.
        </p>
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-2">
        {PLACEHOLDER_STUDIES.map((study) => (
          <div
            key={study.industry}
            className="rounded-2xl border border-dashed border-black/15 bg-white p-8"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-teal">
              {study.industry} · Template
            </p>
            <p className="mt-4 text-sm font-medium text-ink">Challenge</p>
            <p className="mt-1 text-sm text-ink/60">{study.challenge}</p>
            <p className="mt-4 text-sm font-medium text-ink">Approach</p>
            <p className="mt-1 text-sm text-ink/60">{study.approach}</p>
            <p className="mt-4 text-sm font-medium text-ink">Result</p>
            <p className="mt-1 text-sm italic text-ink/40">{study.result}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-sm text-ink/40">
        Note to self: replace both cards with real engagements before this site
        goes live. Do not publish placeholder results as real client outcomes.
      </p>
    </div>
  );
}
