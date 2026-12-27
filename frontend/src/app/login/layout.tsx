import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Masuk Guru & Admin",
  alternates: {
    canonical: "/login",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function LoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
