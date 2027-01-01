import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth-guard";

export async function GET() {
  const { user, response } = await requireUser();

  if (response) {
    return response;
  }

  return NextResponse.json({
    message: "Authenticated successfully",
    user: {
      id: user!.id,
      name: user!.name,
      email: user!.email,
    },
  });
}