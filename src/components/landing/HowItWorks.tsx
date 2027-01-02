const steps = [
  {
    number: "01",
    title: "Connect Your GitHub",
    description:
      "Connect your GitHub account and select the repositories you want to evaluate.",
  },
  {
    number: "02",
    title: "Demonstrate Your Skills",
    description:
      "Complete technical questions and practical challenges designed around real engineering competencies.",
  },
  {
    number: "03",
    title: "Get Your Evidence Report",
    description:
      "Receive an evidence-based report showing your demonstrated strengths and areas that need improvement.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-24 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-amber-400 uppercase">
            The Process
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            How It Works
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/50">
            A simple process to turn your technical knowledge and projects
            into meaningful skill evidence.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-amber-400/30 hover:bg-amber-400/[0.03]"
            >
              <span className="text-4xl font-bold text-amber-400/50 transition group-hover:text-amber-400">
                {step.number}
              </span>

              <h3 className="mt-7 text-xl font-semibold text-white">
                {step.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/50">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}