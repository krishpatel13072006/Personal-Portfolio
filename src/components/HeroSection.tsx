import { Button } from "@/components/ui/button";
import { ArrowDown, Download, Mail } from "lucide-react";
import profileImg from "@/assets/krish-profile.jpg";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-black">
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-accent/20 rounded-full blur-xl float" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/10 rounded-full blur-lg float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-brand-accent/10 rounded-full blur-2xl float" style={{ animationDelay: '4s' }} />
        <div className="absolute top-1/2 right-10 w-20 h-20 bg-white/20 rounded-full blur-md float" style={{ animationDelay: '1s' }} />
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-6 h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          
          {/* Text Content */}
          <div className="space-y-8 slide-up">
            <div className="space-y-4">
              <p className="text-brand-accent-light font-medium text-lg">Hello, I'm</p>
              <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                Krish <span className="gradient-text bg-gradient-to-r from-brand-accent to-brand-accent-light bg-clip-text text-transparent">Patel</span>
              </h1>
              <h2 className="text-xl lg:text-2xl text-white/90 font-medium">
                Passionate Web Developer | Java & Web Technologies Enthusiast
              </h2>
              <p className="text-lg text-white/80 max-w-xl leading-relaxed">
                Turning Ideas into Interactive Experiences. Currently pursuing B.E. in Computer Engineering,
                specializing in Java technologies, modern web development, and creating impactful digital solutions.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="accent" 
                size="lg"
                onClick={() => scrollToSection('portfolio')}
                className="shadow-accent"
              >
                View My Work
                <ArrowDown className="w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => scrollToSection('contact')}
                 className="border-white/30 text-none transition-transform duration-300 hover:scale-[1.05]"
              >
                <Mail className="w-5 h-5" />
                Contact Me
              </Button>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 pt-8">
              <div className="text-center">
                {/* <div className="text-3xl font-bold text-white">2+</div>
                <div className="text-white/70 text-sm">Years Experience</div> */}
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">10+</div>
                <div className="text-white/70 text-sm">Projects Built</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">9.6</div>
                <div className="text-white/70 text-sm">CGPA</div>
              </div>
            </div>
          </div>
          
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-accent rounded-full blur-xl opacity-30 scale-110" />
              <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl pulse-glow">
                <img 
                  src={profileImg} 
                  alt="Krish Patel - Web Developer" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Elements around image */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-brand-accent rounded-full float" />
              <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-white rounded-full float" style={{ animationDelay: '1.5s' }} />
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-brand-accent-light rounded-full float" style={{ animationDelay: '3s' }} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;