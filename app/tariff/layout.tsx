import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Suites Tariff & Corporate Rates | Sector 51 Gurugram",
  description:
    "Monthly and daily corporate tariffs for Studio, 1 BHK, and 2 BHK serviced apartments at The Royalens Suites, Sector 51, Gurugram.",
  alternates: { canonical: "/tariff/" },
};

export default function TariffLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
