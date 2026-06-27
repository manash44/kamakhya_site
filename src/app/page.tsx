import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { CulturalHighlights } from "@/components/cultural-highlights";
import { SpiritualExperience } from "@/components/spiritual-experience";
import { InteractiveAttractions } from "@/components/interactive-attractions";
import { VideoExperience } from "@/components/video-experience";
import { InteractiveTimeline } from "@/components/interactive-timeline";
import { AmbubachiMela } from "@/components/ambubachi-mela";
import { VirtualTourPlaceholder } from "@/components/virtual-tour-placeholder";
import { ExploreAssam } from "@/components/explore-assam";
import { Testimonials } from "@/components/testimonials";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary/30 selection:text-primary-foreground">
      <Navbar />
      <Hero />
      <CulturalHighlights />
      <SpiritualExperience />
      <InteractiveAttractions />
      <VideoExperience />
      <InteractiveTimeline />
      <AmbubachiMela />
      <VirtualTourPlaceholder />
      <ExploreAssam />
      <Testimonials />
      <Footer />
    </main>
  );
}
