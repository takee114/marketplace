import { checkUser } from "@/lib/checkUser";
import HeaderClient from "./HeaderClient";
import { unstable_noStore as noStore } from "next/cache";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export default async function Header({ isAdminPage = false }) {
  noStore();
  const user = await checkUser();
  const isAdmin = user?.role === "ADMIN";
  return <HeaderClient isAdminPage={isAdminPage} isAdmin={!!isAdmin} />;
}
