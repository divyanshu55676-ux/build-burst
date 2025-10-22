import { Button } from "@/components/ui/button";
import { Shield, Download } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-purple-900/90" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
          <Shield className="w-4 h-4 text-primary-foreground" />
          <span className="text-sm font-medium text-primary-foreground">India's #1 AI Road Safety App</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 tracking-tight">
          FARISHTE
        </h1>
        
        <p className="text-2xl md:text-3xl font-semibold text-primary-foreground/90 mb-4">
          Your AI-Powered Guardian on the Road
        </p>
        
        <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-3xl mx-auto">
          Advanced AI technology that detects drowsy driving, prevents accidents, and connects you with emergency help in seconds. Join 300M+ drivers in making India's roads safer.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-glow text-lg px-8 py-6">
            <Download className="mr-2 h-5 w-5" />
            Download Now
          </Button>
          <Button size="lg" variant="outline" className="border-2 border-primary-foreground/30 bg-white/10 hover:bg-white/20 text-primary-foreground backdrop-blur-sm text-lg px-8 py-6">
            Watch Demo
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-3xl font-bold text-primary-foreground mb-1">300M+</div>
            <div className="text-sm text-primary-foreground/70">Potential Users</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-3xl font-bold text-primary-foreground mb-1">1.5L+</div>
            <div className="text-sm text-primary-foreground/70">Lives at Risk/Year</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-3xl font-bold text-primary-foreground mb-1">50%</div>
            <div className="text-sm text-primary-foreground/70">Survival Rate Drop</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="text-3xl font-bold text-primary-foreground mb-1">4 Min</div>
            <div className="text-sm text-primary-foreground/70">Between Deaths</div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-background" style={{
        clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 100%)'
      }} />
    </section>
  );
};
