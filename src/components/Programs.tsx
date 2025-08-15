import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  BookOpen, 
  Wrench, 
  Users, 
  Heart, 
  ArrowRight 
} from "lucide-react";
import programsImage from "@/assets/programs-image.jpg";

const Programs = () => {
  const programs = [
    {
      icon: GraduationCap,
      title: "Scholarships",
      description: "Financial support for tuition, books, and educational expenses to remove economic barriers to education.",
      features: ["Full and partial scholarships", "Merit-based awards", "Need-based assistance", "Graduate program support"],
      color: "primary"
    },
    {
      icon: BookOpen,
      title: "Educational Materials",
      description: "Providing textbooks, digital resources, and learning tools to ensure students have what they need to succeed.",
      features: ["Textbooks and supplies", "Digital learning platforms", "Technology access", "Study resources"],
      color: "secondary"
    },
    {
      icon: Wrench,
      title: "Vocational Training",
      description: "Hands-on training programs that prepare students for in-demand careers and entrepreneurship opportunities.",
      features: ["Trade skills training", "Certification programs", "Entrepreneurship workshops", "Career placement support"],
      color: "accent"
    },
    {
      icon: Users,
      title: "Mentorship",
      description: "One-on-one guidance from experienced professionals and educators to support academic and personal growth.",
      features: ["Academic mentoring", "Career guidance", "Life skills coaching", "Leadership development"],
      color: "primary"
    },
    {
      icon: Heart,
      title: "Socio-Emotional Support",
      description: "Comprehensive wellness programs addressing mental health, counseling, and emotional development needs.",
      features: ["Mental health resources", "Counseling services", "Peer support groups", "Wellness workshops"],
      color: "accent"
    }
  ];

  return (
    <section id="programs" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
            Our{" "}
            <span className="text-gradient-primary">Programs</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive support systems designed to empower students at every stage 
            of their educational journey, from basic needs to advanced career preparation.
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative mb-16 animate-fade-in-up">
          <div className="rounded-2xl overflow-hidden shadow-warm">
            <img
              src={programsImage}
              alt="Students engaged in various educational and vocational training programs"
              className="w-full h-64 sm:h-80 lg:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
                Transforming Lives Through Education
              </h3>
              <p className="text-white/90 text-lg">
                Every program is designed with one goal: unlocking potential and creating opportunity.
              </p>
            </div>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {programs.map((program, index) => (
            <Card 
              key={program.title}
              className="card-elevated p-8 hover:shadow-warm transition-all duration-300 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start space-x-6">
                <div className={`flex items-center justify-center w-16 h-16 bg-gradient-${program.color} rounded-xl shadow-soft flex-shrink-0`}>
                  <program.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display font-bold text-2xl text-foreground mb-3">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {program.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {program.features.map((feature) => (
                      <li key={feature} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" size="sm" className="group">
                    Learn More
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-in-up">
          <div className="bg-gradient-warm rounded-2xl p-8 sm:p-12 shadow-warm">
            <h3 className="font-display font-bold text-3xl text-white mb-4">
              Ready to Make a Difference?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Whether you're a student seeking support or someone who wants to help, 
              we invite you to be part of our mission to create hope, growth, and opportunity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" size="lg" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary">
                Apply for Support
              </Button>
              <Button variant="hero" size="lg">
                Support Our Programs
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;