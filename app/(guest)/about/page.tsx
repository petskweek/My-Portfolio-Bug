import { AboutHero } from "@/components/features/about/AboutHero";
import { Experience } from "@/components/features/about/Experience";
import { AboutDetails } from "@/components/features/about/AboutDetails"; // Add this

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutDetails /> {/* Add this here */}
      <Experience />
    </>
  );
}