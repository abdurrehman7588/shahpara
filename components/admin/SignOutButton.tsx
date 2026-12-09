"use client";

export default function SignOutButton() {
  return (
    <button
      type="button"
      className="text-ink/70 underline-offset-4 hover:underline"
      onClick={async () => {
        await fetch("/api/admin/session", { method: "DELETE" });
        window.location.href = "/admin/login";
      }}
    >
      Sign out
    </button>
  );
}
