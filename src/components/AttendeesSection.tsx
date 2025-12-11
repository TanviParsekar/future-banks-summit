import { 
  Monitor, 
  Rocket, 
  Megaphone, 
  Store, 
  Building, 
  HeartHandshake, 
  CreditCard, 
  Database, 
  Shield 
} from 'lucide-react';

const attendees = [
  { icon: Monitor, title: 'CIOs, CTOs', subtitle: 'Heads of Technology' },
  { icon: Rocket, title: 'Chief Digital Officers', subtitle: 'Digital Transformation' },
  { icon: Megaphone, title: 'Chief Marketing Officers', subtitle: 'Heads of Marketing' },
  { icon: Store, title: 'Heads of', subtitle: 'Retail Banking' },
  { icon: Building, title: 'Heads of', subtitle: 'Corporate Banking' },
  { icon: HeartHandshake, title: 'Heads of', subtitle: 'Customer Experience' },
  { icon: CreditCard, title: 'Heads of', subtitle: 'Cards & Payments' },
  { icon: Database, title: 'Head of', subtitle: 'Data & Analytics' },
  { icon: Shield, title: 'Heads of', subtitle: 'Governance & Compliance' },
];

export const AttendeesSection = () => {
  return (
    <section id="attendees" className="py-24 bg-muted relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            Networking
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Who Will <span className="text-gradient-primary">You Meet?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Connect with top executives and decision-makers from leading financial institutions
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {attendees.map((attendee, index) => (
            <div
              key={attendee.title + attendee.subtitle}
              className="flex items-center gap-4 bg-card p-5 rounded-xl border border-border hover:border-primary/30 transition-all duration-300 group shadow-sm"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <attendee.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{attendee.title}</h3>
                <p className="text-sm text-muted-foreground">{attendee.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-secondary/50 rounded-full border border-border">
            <span className="text-muted-foreground">Join</span>
            <span className="text-2xl font-display font-bold text-primary">500+</span>
            <span className="text-muted-foreground">industry professionals</span>
          </div>
        </div>
      </div>
    </section>
  );
};
