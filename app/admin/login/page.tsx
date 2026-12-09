import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { editorEnabled, isSignedIn } from "@/lib/admin/auth";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  if (isSignedIn()) redirect("/admin");
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl border border-ink/10 bg-white p-8 shadow-sm">
        <h1 className="font-display text-2xl">
          Shahpara <span className="text-stamp-deep">editor</span>
        </h1>
        <p className="mt-2 text-sm text-ink/70">Edit product extras and gift guides.</p>
        {editorEnabled() ? (
          <LoginForm />
        ) : (
          <p className="mt-6 rounded-md bg-rose-wash p-3 text-sm text-rose-deep">
            The editor isn’t switched on yet. Add an ADMIN_PASSWORD (at least 8 characters) in Vercel’s settings, then redeploy.
          </p>
        )}
      </div>
    </div>
  );
}
