import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Features } from "@/components/Features";
import { Business } from "@/components/Business";
import { Impact } from "@/components/Impact";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Problem />
      <Features />
      <Business />
      <Impact />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
