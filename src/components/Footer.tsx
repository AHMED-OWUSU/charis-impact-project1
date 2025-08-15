import { Heart, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "About Us", href: "#about" },
    { label: "Our Programs", href: "#programs" },
    { label: "Impact Stories", href: "#impact" },
    { label: "Get Involved", href: "#get-involved" }
  ];

  const supportLinks = [
    { label: "Apply for Scholarship", href: "#" },
    { label: "Volunteer Opportunities", href: "#" },
    { label: "Make a Donation", href: "#" },
    { label: "Corporate Partnerships", href: "#" }
  ];

  const resourceLinks = [
    { label: "Annual Reports", href: "#" },
    { label: "Financial Transparency", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Foundation Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center justify-center w-10 h-10 bg-white/10 rounded-xl">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">Charis Impact</div>
                <div className="text-sm text-primary-foreground/80">Foundation</div>
              </div>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed mb-6">
              Empowering students from underserved communities through education, 
              mentorship, and unwavering support. Creating hope, growth, and opportunity for every child.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="h-4 w-4" />
                <span>info@charisimpact.org</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="h-4 w-4" />
                <span>123 Education Way, Hope City, HC 12345</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Resources</h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="text-center">
            <p className="text-primary-foreground/80 italic text-lg leading-relaxed max-w-4xl mx-auto">
              "Rooted in God's grace and guided by our commitment to justice and equity, 
              we envision a world where every child has access to quality education and 
              the opportunity to walk boldly in their God-given purpose."
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-primary-foreground/60 text-sm mb-4 md:mb-0">
            © 2024 Charis Impact Foundation. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span className="text-primary-foreground/60 text-sm">
              EIN: 12-3456789 | 501(c)(3) Nonprofit
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;