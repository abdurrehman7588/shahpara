/** Sends anyone not signed in to the editor's sign-in page. Server-only. */
import { redirect } from "next/navigation";
import { isSignedIn } from "@/lib/admin/auth";

export function requireAdmin() {
  if (!isSignedIn()) redirect("/admin/login");
}
