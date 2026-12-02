import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SMK GIC Cilegon",
  robots: { index: false },
};

// Minimal root layout for "/" which only forwards visitors to a language.
export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
