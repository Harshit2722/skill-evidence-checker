import Link from "next/link";
import { auth } from "@/auth";
import BrandLogo from "@/components/shared/BrandLogo";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="relative z-20 flex items-center justify-between px-6 py-5">
      <BrandLogo />

      <div className="flex items-center gap-3">
        {session?.user ? (
          <Link
            href="/dashboard"
            className="rounded-xl bg-gradient-to-r from-amber-300 to-orange-500 px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
          >
            Dashboard →
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className="hidden rounded-xl px-4 py-2.5 text-sm text-white transition hover:text-amber-400 sm:block"
            >
              Sign in
            </Link>

            <Link
              href="/register"
              className="rounded-xl bg-gradient-to-r from-amber-300 to-orange-500 px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
            >
              Get Started →
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}