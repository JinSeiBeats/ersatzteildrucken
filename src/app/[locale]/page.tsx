import HeroSection from "@/components/home/HeroSection";
import ProcessSteps from "@/components/home/ProcessSteps";
import TestimonialsCarousel from "@/components/home/TestimonialsCarousel";
import GallerySlider from "@/components/home/GallerySlider";
import RequestForm from "@/components/home/RequestForm";
import PackagesSection from "@/components/home/PackagesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProcessSteps />
      <TestimonialsCarousel />
      <GallerySlider />
      <RequestForm />
      <PackagesSection />
    </>
  );
}
