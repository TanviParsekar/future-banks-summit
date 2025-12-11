import { TrendingUp, Users, Lightbulb } from 'lucide-react';

const features = [
  {
    icon: TrendingUp,
    title: 'Digital Transformation',
    description: 'Explore next-gen technologies reshaping the banking sector',
  },
  {
    icon: Users,
    title: 'Industry Leaders',
    description: 'Connect with top executives and decision-makers',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Showcase',
    description: 'Discover cutting-edge solutions and practical case studies',
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-muted relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            About The Event
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Shaping the Future of <span className="text-gradient-primary">Banking</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed">
            The banking industry worldwide is undergoing phenomenal change, giving banks an opportunity to relook into their existing business models and take a huge leap towards the future.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card p-8 rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 shadow-card hover:shadow-primary group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border shadow-card">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-4">
                Event Overview
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The 4th Annual Future Banks Summit KSA 2023 will showcase the latest innovations and practical case studies, along with interactive panel discussions designed to guide the banking sector in KSA in identifying the right strategies to overcome long-standing resistance and be future-ready!
              </p>
              <p className="text-muted-foreground leading-relaxed">
                An exciting and timely conference discussing the future of the financial industry in KSA driven by innovation and digital advancements, including AI, digital banking, metaverse banking, intelligent automation, regtech, data analytics, cloud migration, cyber security, and digital payments.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-secondary/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-display font-bold text-primary mb-2">2</div>
                <div className="text-sm text-muted-foreground">Days of Insights</div>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-display font-bold text-primary mb-2">30+</div>
                <div className="text-sm text-muted-foreground">Expert Speakers</div>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-display font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Attendees</div>
              </div>
              <div className="bg-secondary/50 rounded-xl p-6 text-center">
                <div className="text-3xl font-display font-bold text-primary mb-2">10+</div>
                <div className="text-sm text-muted-foreground">Topic Tracks</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
