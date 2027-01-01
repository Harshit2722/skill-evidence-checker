import Link from "next/link";

export default function BrandLogo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="text-xl font-bold text-amber-400">{"{ }"}</span>
      <span className="text-xl font-bold tracking-tight text-white">
        Skill Evidence Checker
      </span>
    </Link>
  );
}