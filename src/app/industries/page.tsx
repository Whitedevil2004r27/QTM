import type { Metadata } from "next";
import { IndustriesExplorerExperience } from "@/components/industries/IndustriesExplorerExperience";

export const metadata: Metadata = {
  title: "Industries & Applications | Quantum Terra Minerals™",
  description:
    "Explore all 20 industrial application sectors connected with Quantum Terra Minerals' industrial mineral portfolio and verified branded product lines.",
};

export default function IndustriesPage() {
  return <IndustriesExplorerExperience />;
}
