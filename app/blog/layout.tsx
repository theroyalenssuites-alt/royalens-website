import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Housing Blog | The Royalens Suites Gurugram",
  description:
    "Insights on corporate serviced apartments, B2B relocation, and executive stays near Artemis Hospital & Sector 51, Gurugram.",
  alternates: { canonical: "/blog/" },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
