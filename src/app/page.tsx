import BackgroundBeamsWithCollision from "@/components/animation/background/BackgroundBeamsWithCollision";
import BusinessGrowth from "@/components/main/BusinessGrowth";
import ContactSection from "@/components/main/ContactSection";
import OurServices from "@/components/main/OurServices";
import SocialMediaShowcase from "@/components/main/SocialMediaShowcase";
import Testimonials from "@/components/main/Testimonials";
import WhyChooseUs from "@/components/main/WhyChooseUs";
import HeroSection from "@/components/main/HeroSection";
import BlogPostGrid from "@/components/main/BlogPostGrid";
import ProjectsSlider from "@/components/home/ProjectsSlider";
import CaseStudy from "@/components/main/CaseStudy";
import PortfolioGrid from "@/components/main/PortfolioGrid";

export default function Home() {
  return (
    <div className="relative z-10 bg-cream-white">
        {/* <div className="w-full overflow-hidden">
      <HeroSection 
      video="/videos/video-01.mp4"
      img=""
      />
      </div> */}
      <BackgroundBeamsWithCollision className="min-h-screen h-full">
        <SocialMediaShowcase />
    </BackgroundBeamsWithCollision>
        <OurServices />
        <BusinessGrowth />
        <WhyChooseUs />
        {/* <PortfolioGrid /> */}
        <Testimonials />
        {/* <CaseStudy /> */}
        {/* <BlogPostGrid/> */}
        <ContactSection />
      </div>
  );
}
