import type { Metadata } from "next";
import { MineralsExplorerExperience } from "@/components/minerals/MineralsExplorerExperience";

export const metadata: Metadata = {
  title: "The Mineral Gallery | Quantum Terra Minerals™",
  description:
    "Explore Quantum Terra Minerals' industrial mineral collection — China Clay / Kaolin, Bentonite, Silica Sand, Bauxite, Ball Clay, Quartz, and specialized branded product lines.",
};

export default function MineralsPage() {
  return <MineralsExplorerExperience />;
}
