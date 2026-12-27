import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sesi Ujian",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ExamLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
