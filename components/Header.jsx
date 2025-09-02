import { checkUser } from "@/lib/checkUser";
import HeaderClient from "./HeaderClient";

export default async function Header({ isAdminPage = false }) {
  const user = await checkUser();
  const isAdmin = user?.role === "ADMIN";
  return <HeaderClient isAdminPage={isAdminPage} isAdmin={!!isAdmin} />;
}
