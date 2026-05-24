import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Project | Muhammad Arruhfath",
  description: "Website profil pribadi menggunakan Next.js dan Tailwind CSS",
};

export default function MyprojectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="pt-24 md:pt-32">{children}</div>;
}