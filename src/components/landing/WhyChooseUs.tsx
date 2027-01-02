const benefits = [
  {
    title: "Evidence over assumptions",
    description:
      "Your skills are evaluated using actual code and assessment responses, not just the technologies listed on your resume.",
  },
  {
    title: "Know exactly where you stand",
    description:
      "Understand which competencies you have demonstrated and where additional evidence is needed.",
  },
  {
    title: "Transparent evaluation",
    description:
      "Every finding is connected to supporting evidence, so you can understand how your results were determined.",
  },
  {
    title: "Improve with direction",
    description:
      "Receive specific feedback that helps you focus your learning and strengthen your technical projects.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="px-6 py-24 lg:px-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-amber-400 uppercase">
            Why Skill Evidence Checker
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
            Your Skills Deserve
            <span className="block text-amber-400">
              More Than a Claim.
            </span>
          </h2>

          <p className="mt-6 text-sm leading-7 text-white/50">
            Knowing a technology and demonstrating the ability to use it
            are two different things. We help bridge that gap through
            structured, evidence-based evaluation.
          </p>
        </div>

        <div className="space-y-7">
          {benefits.map((benefit, index) => (
            <div key={benefit.title} className="flex gap-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/20 bg-amber-400/10 text-sm font-bold text-amber-400">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-7 text-white/50">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}