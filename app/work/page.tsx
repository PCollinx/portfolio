import type { Metadata } from "next";
import { ProjectBrowser } from "@/components/paper/ProjectBrowser";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Apps and websites by Collins Paul, including iKnowBall, eCampusMart and WordWise.",
};

export default function WorkPage() {
  return (
    <>
      <h1 className="title mb-8">Work</h1>
      <ProjectBrowser />
    </>
  );
}
