import Link from "next/link";

import AuthBackground from "@/components/shared/AuthBackground";
import AuthCard from "@/components/auth/AuthCard";
import RegisterForm from "@/components/auth/registerForm";

import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function RegisterPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <AuthBackground>
      <AuthCard
        title="Create account"
        subtitle="Start demonstrating your technical skills."
      >
        <RegisterForm/>

        <p className="pt-1 text-center text-xs text-white/60">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-amber-400 underline underline-offset-4 transition-colors hover:text-white"
          >
            Sign in
          </Link>
        </p>
      </AuthCard>
    </AuthBackground>
  );
}