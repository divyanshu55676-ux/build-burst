import { Shield, Heart, TrendingUp, Globe, Zap } from "lucide-react";

export const Impact = () => {
  const impacts = [
    {
      icon: Shield,
      title: "Essential Solution",
      description: "Protects riders, drivers, truckers & families in one unified ecosystem",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Heart,
      title: "Lives Saved",
      description: "AI detects crashes & drowsy driving; community rescue ensures faster help arrives",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      icon: Zap,
      title: "Social Change",
      description: "Gamified driving builds safer habits across millions of users nationwide",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: Globe,
      title: "Scalable Potential",
      description: "Designed for national adoption and ready for global expansion",
      color: "text-purple-600",
      bgColor: "bg-purple-600/10",
    },
    {
      icon: TrendingUp,
      title: "Economic Relief",
      description: "Reduces medical costs, insurance losses, and productivity impact significantly",
      color: "text-blue-600",
      bgColor: "bg-blue-600/10",
    },
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)',
        backgroundSize: '40px 40px',
      }} />

      <div className="container px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The FARISHTE Impact
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transforming road safety across India, one journey at a time
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {impacts.map((impact, index) => {
            const Icon = impact.icon;
            return (
              <div 
                key={index}
                className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all duration-300 border border-border"
              >
                <div className={`w-14 h-14 rounded-xl ${impact.bgColor} flex items-center justify-center mb-4`}>
                  <Icon className={`w-7 h-7 ${impact.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3">{impact.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{impact.description}</p>
              </div>
            );
          })}
        </div>

        {/* Quote Section */}
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-12 border border-primary/20">
          <div className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            "Dil Se Bulaya, Farishta Aaya"
          </div>
          <p className="text-xl text-muted-foreground italic">
            When called from the heart, an angel arrives
          </p>
          <div className="mt-8 text-lg text-foreground font-medium">
            "Farishte aapki jaan bachane ke liye hamesha taiyar"
          </div>
          <div className="text-muted-foreground">
            FARISHTE is always ready to save your life
          </div>
        </div>

        {/* Competitive Edge */}
        <div className="mt-16 max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8">Why FARISHTE Stands Out</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="font-bold text-primary mb-2">🤖 AI + IoT Integration</div>
              <p className="text-sm text-muted-foreground">Predictive risk analysis with satellite support and low-network functionality</p>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="font-bold text-accent mb-2">🌐 Community Ecosystem</div>
              <p className="text-sm text-muted-foreground">Multi-user platform connecting riders, drivers, families, and emergency responders</p>
            </div>
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="font-bold text-secondary mb-2">🎯 Gamified Experience</div>
              <p className="text-sm text-muted-foreground">Rewards, challenges, and social leaderboards encourage safer driving habits</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
