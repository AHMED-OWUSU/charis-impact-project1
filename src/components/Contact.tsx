import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "info@charisimpact.org",
      description: "General inquiries and support"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "(555) 123-4567",
      description: "Monday - Friday, 9AM - 5PM EST"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "123 Education Way, Hope City, HC 12345",
      description: "Main office and resource center"
    },
    {
      icon: Clock,
      title: "Office Hours",
      content: "Mon - Fri: 9AM - 5PM",
      description: "Weekend appointments available"
    }
  ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
            Get in{" "}
            <span className="text-gradient-primary">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have questions about our programs? Want to get involved? Need support? 
            We're here to help and would love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="animate-fade-in-up">
            <Card className="card-elevated p-8">
              <h3 className="font-display font-bold text-2xl text-foreground mb-6">
                Send Us a Message
              </h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                      First Name *
                    </label>
                    <Input
                      id="firstName"
                      placeholder="Your first name"
                      className="h-12"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                      Last Name *
                    </label>
                    <Input
                      id="lastName"
                      placeholder="Your last name"
                      className="h-12"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    className="h-12"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="h-12"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    placeholder="How can we help you?"
                    className="h-12"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    required
                  />
                </div>

                <Button variant="default" size="lg" className="w-full group">
                  Send Message
                  <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="animate-slide-in-right">
            <div className="space-y-8">
              {/* Contact Cards */}
              {contactInfo.map((info, index) => (
                <Card 
                  key={info.title}
                  className="card-warm p-6 hover:shadow-warm transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-xl shadow-soft flex-shrink-0">
                      <info.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{info.title}</h4>
                      <div className="font-medium text-primary mb-1">{info.content}</div>
                      <div className="text-sm text-muted-foreground">{info.description}</div>
                    </div>
                  </div>
                </Card>
              ))}

              {/* Social Media */}
              <Card className="card-warm p-6">
                <h4 className="font-semibold text-foreground mb-4">Follow Our Journey</h4>
                <p className="text-muted-foreground mb-6">
                  Stay connected with our latest updates, success stories, and community impact.
                </p>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="flex items-center justify-center w-10 h-10 bg-gradient-primary rounded-lg shadow-soft hover:shadow-warm hover:scale-110 transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5 text-white" />
                    </a>
                  ))}
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="card-warm p-6">
                <h4 className="font-semibold text-foreground mb-4">Quick Actions</h4>
                <div className="space-y-3">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    Download Program Brochure
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    Schedule a Consultation
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    Request Information Packet
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;