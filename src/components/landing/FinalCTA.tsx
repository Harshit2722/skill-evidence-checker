import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="px-6 py-24 lg:px-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-amber-400/20 bg-gradient-to-br from-[#21150c] via-[#130e0a] to-[#090909] px-8 py-16 text-center sm:px-16">
        <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-orange-500/15 blur-[100px]" />

        <div className="relative z-10">
          <p className="mb-4 text-xs font-bold tracking-[0.25em] text-amber-400 uppercase">
            Take the Next Step
          </p>

          <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl">
            Ready to Prove What
            <span className="text-amber-400"> You Know?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50">
            Stop relying on claims alone. Start building a clear picture
            of your technical abilities through real evidence.
          </p>

          <Link
            href="/register"
            className="mt-9 inline-flex rounded-xl bg-gradient-to-r from-amber-300 to-orange-500 px-8 py-4 text-sm font-bold text-black shadow-lg shadow-orange-500/10 transition hover:brightness-110"
          >
            Get Started Now →
          </Link>
        </div>
      </div>
    </section>
  );
}