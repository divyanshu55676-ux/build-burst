import { AlertTriangle, Users, Clock, TrendingDown } from "lucide-react";

export const Problem = () => {
  const problems = [
    {
      icon: AlertTriangle,
      stat: "1 death every 4 minutes",
      description: "1.5 lakh+ annual deaths on Indian roads",
    },
    {
      icon: Users,
      stat: "70% victims aged 18-35",
      description: "Young workforce lost to preventable accidents",
    },
    {
      icon: Clock,
      stat: "Golden Hour wasted",
      description: "50% survival drop if emergency help is delayed",
    },
    {
      icon: TrendingDown,
      stat: "₹1.5-2 lakh crore/year",
      description: "Economic burden (~3% of India's GDP)",
    },
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            India's Road Safety Crisis
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Unsafe behaviors go unnoticed. No citizen reporting. Millions witness risks but cannot alert others.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div 
                key={index} 
                className="bg-card rounded-xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-border hover:border-secondary/50"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-secondary">{problem.stat}</h3>
                <p className="text-muted-foreground">{problem.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 p-8 bg-destructive/5 rounded-xl border-l-4 border-destructive max-w-4xl mx-auto">
          <h3 className="text-xl font-bold mb-3 text-destructive">Critical Issues</h3>
          <ul className="space-y-2 text-foreground">
            <li className="flex items-start">
              <span className="text-destructive mr-2">•</span>
              <span>15% crashes involve alcohol/fatigue - undetected late-night risks</span>
            </li>
            <li className="flex items-start">
              <span className="text-destructive mr-2">•</span>
              <span>45% two-wheeler deaths due to no helmet</span>
            </li>
            <li className="flex items-start">
              <span className="text-destructive mr-2">•</span>
              <span>Overspeeding, harsh braking, and dangerous swerves go completely unnoticed</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
