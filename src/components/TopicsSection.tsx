import { 
  Globe, 
  Smartphone, 
  CreditCard, 
  Users, 
  BarChart3, 
  Building2, 
  Cloud, 
  Wallet, 
  Fingerprint, 
  Glasses 
} from 'lucide-react';

const topics = [
  {
    icon: Globe,
    title: 'Vision 2030',
    description: 'Emergence of the Kingdom as a Global Financial Leader',
  },
  {
    icon: Smartphone,
    title: 'Digital Transformation',
    description: 'The Foundational Platform for Achieving Business Agility',
  },
  {
    icon: CreditCard,
    title: 'Future of Payments',
    description: 'Payments Today & Tomorrow - The Future of Digital Payments',
  },
  {
    icon: Users,
    title: 'Customer Experience',
    description: 'Providing a Next-Gen Seamless Banking Customer Experience',
  },
  {
    icon: BarChart3,
    title: 'Data & Analytics',
    description: 'Providing a 360° Overview to Banks & Customers',
  },
  {
    icon: Building2,
    title: 'Open Banking',
    description: 'Bringing Legacy Banks and Fintechs Together',
  },
  {
    icon: Cloud,
    title: 'Cloud Imperative',
    description: 'A Key Enabler for Banks to Achieve Business Agility',
  },
  {
    icon: Wallet,
    title: 'Future of NBFIs',
    description: 'Revolutionizing the Money Market in KSA',
  },
  {
    icon: Fingerprint,
    title: 'Digital-Only Banks',
    description: "The Rise of 'Invisible Banks' for Gen-Z Customers",
  },
  {
    icon: Glasses,
    title: 'Metaverse Banking',
    description: 'Experiential Banking in Metaverse - The Third World Banking',
  },
];

export const TopicsSection = () => {
  return (
    <section id="topics" className="py-24 bg-background relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            Conference Agenda
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Topic <span className="text-gradient-primary">Highlights</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explore the cutting-edge topics that will shape the future of banking in the Kingdom
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {topics.map((topic, index) => (
            <div
              key={topic.title}
              className="group relative bg-card rounded-xl p-6 border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-primary cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <topic.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {topic.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {topic.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
