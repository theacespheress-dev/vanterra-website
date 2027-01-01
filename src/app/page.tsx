import { Hero } from "@/components/home/Hero";
import { AboutIntro, FinalCta, IndustriesBand, ProcessSteps, ServicesGrid, WhyChoose } from "@/components/home/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <ServicesGrid />
      <IndustriesBand />
      <ProcessSteps />
      <WhyChoose />
      <FinalCta />
    </>
  );
}
