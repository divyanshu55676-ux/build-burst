import { Button } from "@/components/ui/button";
import { Download, ArrowRight } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-700 to-primary-glow" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_50%)]" />

      <div className="container px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Join the Safety Revolution
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Be part of India's largest road safety community. Download FARISHTE today and make every journey safer.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-glow text-lg px-8 py-6">
              <Download className="mr-2 h-5 w-5" />
              Download for Android
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white bg-white hover:bg-white/90 text-primary text-lg px-8 py-6">
              Download for iOS
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* What We Need */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-2xl mb-2">💰</div>
              <h3 className="font-bold text-primary-foreground mb-2">Funding</h3>
              <p className="text-sm text-primary-foreground/80">Strategic investment to scale across high-risk regions</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-2xl mb-2">🤝</div>
              <h3 className="font-bold text-primary-foreground mb-2">Partnerships</h3>
              <p className="text-sm text-primary-foreground/80">Collaborate with govt, fleets, insurance & tech companies</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="text-2xl mb-2">🧪</div>
              <h3 className="font-bold text-primary-foreground mb-2">Beta Testers</h3>
              <p className="text-sm text-primary-foreground/80">Early adopters to validate AI & community features</p>
            </div>
          </div>

          {/* Market Opportunity */}
          <div className="mt-12 bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-primary-foreground mb-4">Massive Market Opportunity</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-primary-foreground">
              <div>
                <div className="text-3xl font-bold">300M+</div>
                <div className="text-sm opacity-80">Drivers in India</div>
              </div>
              <div>
                <div className="text-3xl font-bold">70%+</div>
                <div className="text-sm opacity-80">Smartphone Users</div>
              </div>
              <div>
                <div className="text-3xl font-bold">#1</div>
                <div className="text-sm opacity-80">In Road Fatalities</div>
              </div>
              <div>
                <div className="text-3xl font-bold">Global</div>
                <div className="text-sm opacity-80">Scale Potential</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
