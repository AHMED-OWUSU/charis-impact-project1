import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, Users, BookOpen, Lightbulb } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description: "We lead with empathy and understanding, meeting each student where they are."
    },
    {
      icon: Users,
      title: "Community",
      description: "We believe in the power of collective action to create lasting change."
    },
    {
      icon: BookOpen,
      title: "Education",
      description: "Quality education is the foundation for breaking cycles of poverty."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We seek creative solutions to address educational barriers and challenges."
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
            Our Story of{" "}
            <span className="text-gradient-warm">Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Founded on the belief that every child deserves access to quality education, 
            Charis Impact Foundation works to remove barriers and create pathways to success.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Mission */}
          <div className="animate-fade-in-up">
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl shadow-soft">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-foreground">Our Mission</h3>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Charis Impact Foundation is dedicated to empowering students from underserved and 
              low-income communities to reach their full academic and career potential. We provide 
              scholarships, educational materials, vocational training opportunities, mentorship, 
              and essential socio-emotional support.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our work focuses primarily on students within the school environment, ensuring they 
              receive the resources and guidance needed to succeed. By limiting financial and 
              systemic barriers, we foster inclusive opportunities that promote long-term 
              educational success, personal development, and economic advancement.
            </p>
          </div>

          {/* Vision */}
          <div className="animate-slide-in-right">
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-accent rounded-xl shadow-accent">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display font-bold text-2xl text-foreground">Our Vision</h3>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Rooted in God's grace and guided by our commitment to justice, equity, and the 
              principles of UN Sustainable Development Goal 4, we envision a world where every 
              child, regardless of background, has access to quality education.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We exist to cultivate empowered learners and future leaders by breaking down 
              barriers and providing hope, growth, and opportunity through education, mentorship, 
              and compassion – so that every child may thrive, lead, and shine as a light in 
              their community and beyond.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="animate-fade-in-up">
          <h3 className="font-display font-bold text-3xl text-center text-foreground mb-12">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card 
                key={value.title} 
                className="card-warm p-6 text-center hover:shadow-warm transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-xl shadow-soft mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h4 className="font-display font-semibold text-xl text-foreground mb-3">
                  {value.title}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;