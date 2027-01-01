import Link from "next/link";

import AuthBackground from "@/components/shared/AuthBackground";
import AuthCard from "@/components/auth/AuthCard";
import LoginForm from "@/components/auth/loginForm";

import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <AuthBackground>
      <AuthCard
        title="Welcome Back"
        subtitle="Continue your skill verification journey."
      >
        <LoginForm/>

        <p className="pt-1 text-center text-xs text-white/60">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-amber-400 underline underline-offset-4 transition-colors hover:text-white"
          >
            Sign up
          </Link>
        </p>
      </AuthCard>
    </AuthBackground>
  );
}