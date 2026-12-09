import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies — NewAgeSys IT",
  description:
    "Explore selected projects across healthcare, logistics, enterprise software, AI, and recruiting technology delivered by NewAgeSys IT.",
};

export default function CaseStudyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
