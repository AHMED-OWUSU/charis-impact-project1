import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Users, 
  GraduationCap, 
  Heart, 
  Star,
  Quote,
  MapPin,
  School
} from "lucide-react";
import impactImage from "@/assets/impact-image.jpg";
import foundationVideo from "@/assets/this vid.mp4";

// Import Amakom Impact images
import amakomImage1 from "@/assets/amakom impact/WhatsApp Image 2025-08-05 at 1.40.52 PM.jpeg";
import amakomImage2 from "@/assets/amakom impact/WhatsApp Image 2025-08-05 at 1.39.46 PM (1).jpeg";
import amakomImage3 from "@/assets/amakom impact/WhatsApp Image 2025-08-05 at 1.39.46 PM.jpeg";
import amakomImage4 from "@/assets/amakom impact/WhatsApp Image 2025-08-10 at 3.00.56 PM (2).jpeg";
import amakomImage5 from "@/assets/amakom impact/WhatsApp Image 2025-08-10 at 3.00.56 PM (1).jpeg";
import amakomImage6 from "@/assets/amakom impact/WhatsApp Image 2025-08-10 at 3.00.56 PM.jpeg";
import amakomImage7 from "@/assets/amakom impact/WhatsApp Image 2025-08-10 at 3.00.35 PM.jpeg";

const Impact = () => {
  const stats = [
    {
      icon: Users,
      number: "500+",
      label: "Students Supported",
      description: "Across underserved communities"
    },
    {
      icon: GraduationCap,
      number: "50+",
      label: "Scholarships Awarded",
      description: "In the past year alone"
    },
    {
      icon: Heart,
      number: "100+",
      label: "Mentorship Connections",
      description: "Ongoing relationships"
    },
    {
      icon: TrendingUp,
      number: "95%",
      label: "Success Rate",
      description: "Students advancing to next level"
    }
  ];

  const testimonials = [
    {
      name: "Maria Rodriguez",
      role: "College Graduate",
      content: "The Charis Foundation didn't just give me a scholarship – they gave me hope. The mentorship program helped me navigate college applications and now I'm pursuing my dream of becoming a teacher.",
      rating: 5
    },
    {
      name: "James Thompson",
      role: "Vocational Training Graduate",
      content: "The vocational training program opened doors I never knew existed. Now I have my own electrical contracting business and I'm giving back to my community.",
      rating: 5
    },
    {
      name: "Sarah Williams",
      role: "High School Senior",
      content: "Having a mentor through Charis changed everything for me. Someone believed in me when I didn't believe in myself. Now I'm headed to university in the fall.",
      rating: 5
    }
  ];

  const impactInstitutions = [
    {
      name: "Amakom Methodist Basic School",
      location: "Bosomtwe District, Ghana",
      description: "A rural school serving over 200 students from farming communities. Many students face challenges accessing quality education due to economic constraints and limited resources.",
      images: [amakomImage1, amakomImage2, amakomImage3, amakomImage4, amakomImage5, amakomImage6, amakomImage7],
      donationType: "Educational Materials & Supplies",
      date: "August 2025"
    }
  ];

  return (
    <section id="impact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
            Our{" "}
            <span className="text-gradient-accent">Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Every student we support represents a life transformed, a community strengthened, 
            and a future brightened. Here's the difference we're making together.
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card 
              key={stat.label}
              className="card-warm p-6 text-center hover:shadow-warm transition-all duration-300 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-xl shadow-soft mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
              <div className="font-semibold text-foreground mb-1">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </Card>
          ))}
        </div>

        {/* Donation Impact Section */}
        <div className="mb-20 animate-fade-in-up">
          <div className="text-center mb-12">
            <h3 className="font-display font-bold text-3xl text-foreground mb-4">
              Donations in Action
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how your support directly impacts schools and communities through our donation programs.
            </p>
          </div>

          {impactInstitutions.map((institution, index) => (
            <Card key={institution.name} className="card-elevated p-8 mb-8">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                {/* Institution Info */}
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg">
                      <School className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-2xl text-foreground">
                        {institution.name}
                      </h4>
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{institution.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {institution.description}
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm font-medium text-foreground">
                        Donation Type: {institution.donationType}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                      <span className="text-sm font-medium text-foreground">
                        Date: {institution.date}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {institution.images.slice(0, 4).map((image, imgIndex) => (
                    <div key={imgIndex} className="relative group overflow-hidden rounded-lg">
                      <img
                        src={image}
                        alt={`Donation impact at ${institution.name}`}
                        className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  ))}
                  {institution.images.length > 4 && (
                    <div className="relative group overflow-hidden rounded-lg col-span-2">
                      <img
                        src={institution.images[4]}
                        alt={`Donation impact at ${institution.name}`}
                        className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white font-semibold">
                          +{institution.images.length - 4} more photos
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Impact Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="animate-fade-in-up">
            <h3 className="font-display font-bold text-3xl text-foreground mb-6">
              Transforming Lives,{" "}
              <span className="text-gradient-warm">One Student at a Time</span>
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Behind every statistic is a real person with dreams, challenges, and incredible potential. 
              Our holistic approach ensures that students don't just survive their educational journey – they thrive.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              From providing basic educational materials to offering advanced mentorship, 
              we meet students where they are and help them reach where they want to be.
            </p>
            <Button variant="default" size="lg" className="group">
              Read More Success Stories
            </Button>
          </div>

          <div className="animate-slide-in-right">
            <Card className="card-elevated p-6 shadow-warm">
              <div className="text-center mb-6">
                <h4 className="font-display font-bold text-2xl text-foreground mb-2">
                  Our Foundation Story
                </h4>
                <p className="text-muted-foreground">
                  Watch how we're making a difference in communities
                </p>
              </div>
              
              <div className="relative rounded-xl overflow-hidden shadow-soft mb-6">
                <video
                  controls
                  className="w-full h-64 object-cover"
                  poster={impactImage}
                >
                  <source src={foundationVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              
              <div className="bg-gradient-warm rounded-xl p-4 text-center">
                <div className="text-white font-semibold mb-2">Success in Numbers</div>
                <div className="text-white/90 text-sm">
                  95% of our scholarship recipients advance to the next educational level, 
                  with 80% pursuing higher education or skilled trades.
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Testimonials */}
        <div className="animate-fade-in-up">
          <h3 className="font-display font-bold text-3xl text-center text-foreground mb-12">
            Stories of Hope and Growth
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={testimonial.name}
                className="card-elevated p-6 hover:shadow-warm transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-secondary fill-current" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;