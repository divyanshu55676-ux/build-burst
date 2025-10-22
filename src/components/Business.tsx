import { Smartphone, Building2, HandshakeIcon, Gift } from "lucide-react";

export const Business = () => {
  const models = [
    {
      icon: Smartphone,
      title: "Freemium App",
      description: "Free safety alerts with premium subscription features",
      price: "Free + Premium",
    },
    {
      icon: Building2,
      title: "B2B Partnerships",
      description: "Fleet management, logistics & insurance company integrations",
      price: "Enterprise Plans",
    },
    {
      icon: HandshakeIcon,
      title: "Govt & CSR Tie-ups",
      description: "Road safety initiatives & sponsored adoption programs",
      price: "Partnership",
    },
    {
      icon: Gift,
      title: "Reward Ecosystem",
      description: "Brand-sponsored rewards for safe driving behavior",
      price: "Gamified",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Sustainable Business Model
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Multiple revenue streams ensuring long-term impact and growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {models.map((model, index) => {
            const Icon = model.icon;
            return (
              <div 
                key={index}
                className="bg-card rounded-xl p-6 shadow-soft border border-border hover:shadow-medium transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{model.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{model.description}</p>
                <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                  {model.price}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-card rounded-2xl p-8 max-w-4xl mx-auto shadow-medium border border-primary/20">
          <h3 className="text-2xl font-bold mb-6 text-center">Premium Subscription</h3>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="text-accent mr-2">✓</span>
                  <span>Advanced AI predictions & drowsiness detection</span>
                </li>
                <li className="flex items-center">
                  <span className="text-accent mr-2">✓</span>
                  <span>Family tracking & multi-user support</span>
                </li>
                <li className="flex items-center">
                  <span className="text-accent mr-2">✓</span>
                  <span>Priority emergency response</span>
                </li>
                <li className="flex items-center">
                  <span className="text-accent mr-2">✓</span>
                  <span>Detailed safety reports & analytics</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">₹99-199</div>
              <div className="text-muted-foreground mb-4">per month</div>
              <div className="inline-block px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-semibold">
                Premium Features
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
