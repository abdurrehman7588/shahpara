import type { Metadata } from "next";

// The owner's editor: private, never indexed, always fresh.
export const metadata: Metadata = {
  title: { default: "Editor", template: "%s · Shahpara editor" },
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-paper-deep font-sans text-ink">{children}</div>;
}
