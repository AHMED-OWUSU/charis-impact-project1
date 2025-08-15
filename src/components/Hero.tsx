import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Users, BookOpen } from "lucide-react";
import charisVideo from "@/assets/charis video.mp4";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={charisVideo} type="video/mp4" />
          {/* Fallback image if video fails to load */}
          <img
            src="/src/assets/hero-image.jpg"
            alt="Children learning together in a bright, hopeful environment"
            className="w-full h-full object-cover"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl">
          <div className="animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <Heart className="h-4 w-4 text-white" />
              <span className="text-white text-sm font-medium">
                Empowering Communities Since 2024
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight mb-6">
              Hope, Growth, and{" "}
              <span className="text-gradient-hope bg-gradient-to-r from-secondary-light to-accent-light bg-clip-text text-transparent">
                Opportunity
              </span>{" "}
              for Every Child
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-white/90 font-light leading-relaxed mb-8 max-w-3xl">
              Empowering students from underserved communities through scholarships, 
              educational materials, vocational training, and mentorship. Together, 
              we break down barriers and build brighter futures.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button variant="hero" size="lg" className="group">
                Make a Donation
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary">
                Learn Our Story
              </Button>
            </div>

            {/* Impact Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 animate-float">
                <div className="flex items-center justify-center w-12 h-12 bg-secondary/20 rounded-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">500+</div>
                  <div className="text-white/80 text-sm">Students Supported</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 animate-float" style={{ animationDelay: "0.2s" }}>
                <div className="flex items-center justify-center w-12 h-12 bg-accent/20 rounded-lg">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">50+</div>
                  <div className="text-white/80 text-sm">Scholarships Awarded</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 animate-float" style={{ animationDelay: "0.4s" }}>
                <div className="flex items-center justify-center w-12 h-12 bg-primary-light/20 rounded-lg">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">100+</div>
                  <div className="text-white/80 text-sm">Mentorship Connections</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;