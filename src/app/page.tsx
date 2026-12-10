import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { HomepageExperience } from "@/components/home/HomepageExperience";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#08090B] text-[#F3F0EA]">
      <CinematicIntro />
      <HomepageExperience />
    </main>
  );
}
