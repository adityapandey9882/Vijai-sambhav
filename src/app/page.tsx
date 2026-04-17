import HeroSlider from "@/components/HeroSlider";
import About from "@/components/About";
import FocusAreas from "@/components/FocusAreas";
import Impact from "@/components/Impact";
import Campaigns from "@/components/Campaigns";
import Team from "@/components/Team";
import Experts from "@/components/Experts";
import Gallery from "@/components/Gallery";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSlider />
      <About />
      <FocusAreas />
      <Impact />
      <Campaigns />
      <Team />
      <Experts />
      <Gallery />
      <Blog />
      <Testimonials />
      <CTA />
    </div>
  );
}
