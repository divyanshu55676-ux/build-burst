import { Brain, Users, Phone, AlertCircle, Radio, Heart } from "lucide-react";
import aiSafetyIcon from "@/assets/ai-safety-icon.jpg";
import communityIcon from "@/assets/community-icon.jpg";
import emergencyIcon from "@/assets/emergency-icon.jpg";

export const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "Drunk & Sleep Alert",
      description: "AI detects abnormal driving patterns and drowsiness. Automatically sends SOS with location if danger detected.",
      gradient: "from-primary to-primary-glow",
      image: aiSafetyIcon,
    },
    {
      icon: AlertCircle,
      title: "Crash Sense",
      description: "Instant crash detection triggers automatic SOS with live location sharing to emergency contacts.",
      gradient: "from-secondary to-orange-500",
      image: emergencyIcon,
    },
    {
      icon: Users,
      title: "Emergency Crowd Responder",
      description: "Alerts nearest FARISHTE users for fastest help. Community-driven rescue system saves precious minutes.",
      gradient: "from-accent to-green-500",
      image: communityIcon,
    },
    {
      icon: Radio,
      title: "Community Radar",
      description: "Report and receive alerts about unsafe drivers nearby. Real-time safety warnings for the community.",
      gradient: "from-purple-600 to-pink-600",
      image: null,
    },
    {
      icon: Phone,
      title: "Drive Mode + Voice Reply",
      description: "Distraction-free driving with voice-activated controls. Stay connected while keeping eyes on the road.",
      gradient: "from-blue-600 to-cyan-500",
      image: null,
    },
    {
      icon: Heart,
      title: "Golden Hour AI",
      description: "Step-by-step CPR and emergency first-aid guidance. Critical life-saving instructions when every second counts.",
      gradient: "from-red-600 to-rose-500",
      image: null,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 mb-4 rounded-full bg-primary/10 text-primary font-semibold text-sm">
            Phase 1: MVP Features
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            AI-Powered Guardian Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Advanced technology protecting you and your loved ones on every journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group bg-card rounded-2xl p-8 shadow-soft hover:shadow-glow transition-all duration-300 border border-border hover:border-primary/30 hover:-translate-y-1"
              >
                {feature.image ? (
                  <div className="w-16 h-16 rounded-xl mb-6 overflow-hidden">
                    <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                )}
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Phase 2 Teaser */}
        <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-purple-600/10 rounded-2xl p-8 border border-primary/20">
          <h3 className="text-2xl font-bold mb-4 text-center">Coming in Phase 2</h3>
          <div className="grid md:grid-cols-2 gap-4 text-center">
            <div className="bg-background/50 rounded-lg p-4">
              <div className="font-semibold mb-1">🪖 Helmet Detection + Ignition Lock</div>
              <div className="text-sm text-muted-foreground">Works even in no-network zones</div>
            </div>
            <div className="bg-background/50 rounded-lg p-4">
              <div className="font-semibold mb-1">🚦 Red-Light Auto Stop</div>
              <div className="text-sm text-muted-foreground">IoT integration prevents violations</div>
            </div>
            <div className="bg-background/50 rounded-lg p-4">
              <div className="font-semibold mb-1">🤖 Impact Severity AI</div>
              <div className="text-sm text-muted-foreground">Classifies crashes for priority rescue</div>
            </div>
            <div className="bg-background/50 rounded-lg p-4">
              <div className="font-semibold mb-1">🛰️ Satellite Prediction</div>
              <div className="text-sm text-muted-foreground">Real-time high-risk zone warnings</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
