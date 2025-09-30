export const dynamic = "force-dynamic";
export const revalidate = 0;

import { checkUser } from "@/lib/checkUser";
import { redirect } from "next/navigation";

export default async function OnboardingPage({ searchParams }) {
  // Ensure the user exists in our DB, then redirect
  await checkUser();

  const params = await searchParams;
  const next = params?.next || "/";
  redirect(next);
}




