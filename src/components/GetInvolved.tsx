import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Users, 
  GraduationCap, 
  Megaphone,
  ArrowRight,
  DollarSign,
  Clock,
  Globe
} from "lucide-react";

const GetInvolved = () => {
  const ways = [
    {
      icon: Heart,
      title: "Make a Donation",
      description: "Your financial contribution directly supports scholarships, educational materials, and program operations.",
      features: ["One-time donations", "Monthly giving", "Sponsor a student", "Memorial gifts"],
      cta: "Donate Now",
      variant: "donate",
      highlight: true
    },
    {
      icon: Users,
      title: "Volunteer Your Time",
      description: "Share your skills and experience as a mentor, tutor, or program coordinator.",
      features: ["Mentoring students", "Tutoring sessions", "Event coordination", "Administrative support"],
      cta: "Join Our Team",
      variant: "volunteer"
    },
    {
      icon: GraduationCap,
      title: "Apply for Programs",
      description: "Students and families can apply for scholarships, mentorship, and educational support.",
      features: ["Scholarship applications", "Mentorship matching", "Vocational training", "Educational resources"],
      cta: "Apply Today",
      variant: "accent"
    },
    {
      icon: Megaphone,
      title: "Spread the Word",
      description: "Help us reach more students and supporters by sharing our mission with your network.",
      features: ["Social media advocacy", "Community presentations", "Referral programs", "Partnership development"],
      cta: "Get Resources",
      variant: "secondary"
    }
  ];

  const donationLevels = [
    {
      amount: "$25",
      impact: "Provides school supplies for one student for a month"
    },
    {
      amount: "$100",
      impact: "Covers textbooks for one semester"
    },
    {
      amount: "$500",
      impact: "Supports a partial scholarship"
    },
    {
      amount: "$2,500",
      impact: "Funds a full scholarship for one year"
    }
  ];

  return (
    <section id="get-involved" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
            Get{" "}
            <span className="text-gradient-warm">Involved</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Every person who joins our mission brings us closer to a world where every child 
            has access to quality education and the opportunity to thrive.
          </p>
        </div>

        {/* Ways to Get Involved */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {ways.map((way, index) => (
            <Card 
              key={way.title}
              className={`p-8 hover:shadow-warm transition-all duration-300 hover:scale-105 animate-fade-in-up ${
                way.highlight ? 'card-warm border-2 border-primary/20' : 'card-elevated'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start space-x-6">
                <div className={`flex items-center justify-center w-16 h-16 bg-gradient-${way.variant === 'donate' ? 'primary' : way.variant === 'volunteer' ? 'accent' : way.variant === 'accent' ? 'secondary' : 'warm'} rounded-xl shadow-soft flex-shrink-0`}>
                  <way.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-2xl text-foreground mb-3">
                    {way.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {way.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {way.features.map((feature) => (
                      <li key={feature} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant={way.variant as any} size="lg" className="group w-full sm:w-auto">
                    {way.cta}
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Donation Impact */}
        <div className="bg-gradient-hope rounded-2xl p-8 sm:p-12 mb-16 animate-fade-in-up">
          <div className="text-center mb-12">
            <h3 className="font-display font-bold text-3xl text-white mb-4">
              Your Impact in Action
            </h3>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              See how different donation levels translate into real educational opportunities and life-changing support.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {donationLevels.map((level, index) => (
              <div 
                key={level.amount}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl font-bold text-white mb-2">{level.amount}</div>
                <div className="text-white/90 text-sm leading-relaxed">{level.impact}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary">
              Choose Your Impact Level
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-8 animate-fade-in-up">
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-xl shadow-soft mx-auto mb-4">
              <DollarSign className="h-8 w-8 text-white" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">100%</div>
            <div className="text-muted-foreground">of donations go directly to programs</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-accent rounded-xl shadow-accent mx-auto mb-4">
              <Clock className="h-8 w-8 text-white" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">24/7</div>
            <div className="text-muted-foreground">support available for students</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-secondary rounded-xl shadow-warm mx-auto mb-4">
              <Globe className="h-8 w-8 text-white" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">5+</div>
            <div className="text-muted-foreground">communities served nationwide</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;