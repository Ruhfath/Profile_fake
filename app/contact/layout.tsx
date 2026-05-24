import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Muhammad Arruhfath",
  description: "Hubungi Muhammad Arruhfath — Front-end Developer",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="pt-24 md:pt-32">{children}</div>;
}