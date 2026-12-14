import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery & Suites | Serviced Apartments Sector 51 Gurugram",
  description:
    "Explore photos of our Executive Studio, 1 BHK, and 2 BHK corporate serviced apartments at Plot 152, Sector 51, Gurugram.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
