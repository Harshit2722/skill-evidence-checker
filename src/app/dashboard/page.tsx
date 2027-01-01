import { auth } from "@/auth";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#050506] p-8 text-white">
      <h1 className="text-3xl font-bold">
        Welcome, {session.user.name}!
      </h1>

      <p className="mt-2 text-gray-400">
        Your Skill Evidence Checker dashboard.
      </p>
      <LogoutButton />
    </main>
  );
}