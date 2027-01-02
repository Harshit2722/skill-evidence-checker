import Link from "next/link";
import BrandLogo from "@/components/shared/BrandLogo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 md:flex-row">
        <div className="max-w-sm">
          <BrandLogo />

          <p className="mt-5 text-sm leading-7 text-white/50">
            Helping developers demonstrate their technical abilities
            through real code, structured assessments and verifiable
            evidence.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12 sm:gap-20">
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Explore
            </h3>

            <div className="flex flex-col gap-3 text-sm text-white/50">
              <Link href="#features" className="transition hover:text-amber-400">
                Features
              </Link>

              <Link
                href="#how-it-works"
                className="transition hover:text-amber-400"
              >
                How It Works
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Account
            </h3>

            <div className="flex flex-col gap-3 text-sm text-white/50">
              <Link href="/login" className="transition hover:text-amber-400">
                Sign in
              </Link>

              <Link
                href="/register"
                className="transition hover:text-amber-400"
              >
                Create account
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Skill Evidence Checker. All rights reserved.
      </div>
    </footer>
  );
}