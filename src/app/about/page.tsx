import type { Metadata } from "next";
import { AboutPageExperience } from "@/components/about/AboutPageExperience";

export const metadata: Metadata = {
  title: "About Quantum Terra Minerals™ | Heritage & Mineral Expertise Since 1989",
  description:
    "Discover Quantum Terra Minerals™ — founded in Gujarat in 1989, connecting mineral resources with industrial requirements across India and international markets.",
};

export default function AboutPage() {
  return <AboutPageExperience />;
}
