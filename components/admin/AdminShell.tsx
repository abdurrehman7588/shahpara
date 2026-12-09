import Link from "next/link";
import { saveTarget } from "@/lib/admin/store";
import SignOutButton from "@/components/admin/SignOutButton";

type Tab = "products" | "guides";

/** The editor's top bar, tabs and a notice when saving isn't set up. */
export default function AdminShell({ tab, children }: { tab: Tab; children: React.ReactNode }) {
  const target = saveTarget();
  const tabs: { id: Tab; href: string; label: string }[] = [
    { id: "products", href: "/admin", label: "Products" },
    { id: "guides", href: "/admin/guides", label: "Gift guides" },
  ];
  return (
    <>
      <header className="border-b border-ink/10 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="font-display text-lg">
              Shahpara <span className="text-stamp-deep">editor</span>
            </Link>
            <nav className="flex gap-1" aria-label="Editor sections">
              {tabs.map((t) => (
                <Link
                  key={t.id}
                  href={t.href}
                  aria-current={t.id === tab ? "page" : undefined}
                  className={`rounded-md px-3 py-1.5 text-sm font-medium ${t.id === tab ? "bg-stamp-deep text-white" : "text-ink/70 hover:bg-paper-deep hover:text-ink"}`}
                >
                  {t.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Link href="/" target="_blank" className="text-ink/70 underline-offset-4 hover:underline">
              View shop ↗
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>
      {target !== "github" && (
        <p className={`px-4 py-2 text-center text-sm ${target === "none" ? "bg-rose-wash text-rose-deep" : "bg-stamp-light/40 text-ink"}`}>
          {target === "none"
            ? "Saving isn’t set up yet (GITHUB_TOKEN is missing in Vercel). You can look around, but changes can’t be saved."
            : "Test mode: changes are saved to files on this computer, not to the live site."}
        </p>
      )}
      <div className="mx-auto max-w-5xl px-4 py-8">{children}</div>
    </>
  );
}
