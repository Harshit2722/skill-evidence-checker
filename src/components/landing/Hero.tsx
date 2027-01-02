import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-28 text-center lg:py-36">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl">
       

        <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
          Don't Just Claim Skills.
          <span className="mt-2 block bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">
            Prove Them.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/60 sm:text-lg">
          Turn your GitHub projects and technical knowledge into verifiable
          skill evidence. Discover what you know, identify your gaps, and
          demonstrate your real engineering abilities.
        </p>

        <div className="mt-20 flex flex-col items-center justify-center gap-4 sm:flex-row">
         
        </div>

      </div>
    </section>
  );
}