const features = [
  {
    number: "01",
    title: "GitHub Repository Analysis",
    description:
      "Analyze your actual code to identify where and how you demonstrate specific technical skills.",
  },
  {
    number: "02",
    title: "Competency-Based Assessment",
    description:
      "Evaluate individual technical competencies through structured questions and practical challenges.",
  },
  {
    number: "03",
    title: "Evidence-Backed Results",
    description:
      "Understand exactly which parts of your code and answers support your claimed skills.",
  },
  {
    number: "04",
    title: "Skill Gap Identification",
    description:
      "Identify competencies that need more evidence and understand what you should improve.",
  },
  {
    number: "05",
    title: "Transparent Evaluation",
    description:
      "See the reasoning behind your results instead of receiving unexplained scores.",
  },
  {
    number: "06",
    title: "Actionable Feedback",
    description:
      "Get practical recommendations to strengthen your technical abilities and project work.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="border-y border-white/5 bg-white/[0.015] px-6 py-24 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-amber-400 uppercase">
            What We Offer
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            More Than Just a Skill Score
          </h2>

          <p className="mt-4 text-sm leading-7 text-white/50">
            Understand your actual technical abilities through evidence,
            structured assessments and transparent feedback.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="rounded-2xl border border-white/10 bg-[#100d0b]/70 p-7 transition duration-300 hover:-translate-y-1 hover:border-amber-400/30"
            >
              <span className="text-sm font-bold tracking-widest text-amber-400">
                {feature.number}
              </span>

              <h3 className="mt-6 text-lg font-semibold text-white">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/50">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}