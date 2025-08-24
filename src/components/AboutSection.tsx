import { Button } from "@/components/ui/button";
import { BookOpen, Award, Calendar, MapPin } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="space-y-8 slide-up">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-text-primary">
                About <span className="gradient-text">Me</span>
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed">
                I'm a passionate web developer with a deep love for creating interactive and user-friendly 
                digital experiences. Currently pursuing my B.E. in Computer Engineering, I specialize in 
                Java technologies and modern web development.
              </p>
              <p className="text-text-secondary leading-relaxed">
                My journey in technology is driven by curiosity and the excitement of solving complex problems. 
                I believe in writing clean, efficient code and creating applications that not only function well 
                but also provide exceptional user experiences.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-text-primary">What drives me:</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-3 text-text-secondary">
                  <div className="w-2 h-2 bg-brand-accent rounded-full" />
                  Building innovative web solutions that make a difference
                </li>
                <li className="flex items-center gap-3 text-text-secondary">
                  <div className="w-2 h-2 bg-brand-accent rounded-full" />
                  Continuous learning and staying updated with latest technologies
                </li>
                <li className="flex items-center gap-3 text-text-secondary">
                  <div className="w-2 h-2 bg-brand-accent rounded-full" />
                  Creating clean, maintainable, and scalable code
                </li>
                <li className="flex items-center gap-3 text-text-secondary">
                  <div className="w-2 h-2 bg-brand-accent rounded-full" />
                  Collaborating with teams to bring ideas to life
                </li>
              </ul>
            </div>
            
            <Button variant="hero" size="lg" className="shadow-brand">
              <BookOpen className="w-5 h-5" />
              Download Resume
            </Button>
          </div>
          
          {/* Right Content - Education Timeline */}
          <div className="space-y-8 slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-text-primary">Education Journey</h3>
              
              {/* Current Education */}
              <div className="relative">
                <div className="bg-gradient-primary p-6 rounded-2xl shadow-brand">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/20 rounded-xl">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-white mb-2">
                        B.E. in Computer Engineering
                      </h4>
                      <p className="text-white/90 mb-2">Apollo Institute of Engineering and Technology</p>
                      <div className="flex items-center gap-4 text-white/80 text-sm">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          2025 - Present
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          Ahmedabad
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Timeline connector */}
                <div className="absolute left-8 top-20 w-0.5 h-8 bg-gradient-primary" />
              </div>
              
              {/* Previous Education */}
              <div className="bg-surface-secondary p-6 rounded-2xl">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-accent/10 rounded-xl">
                    <BookOpen className="w-6 h-6 text-brand-accent" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-text-primary mb-2">
                      Diploma in Computer Engineering
                    </h4>
                    <p className="text-text-secondary mb-2">Apollo Institute of Engineering and Technology</p>
                    <div className="flex items-center gap-4 text-text-muted text-sm mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        2022 - 2025
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        Ahmedabad
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-brand-accent/10 text-brand-accent text-sm font-medium rounded-full">
                        CGPA: 9.6
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Fun Facts */}
            <div className="bg-gradient-accent p-6 rounded-2xl shadow-accent">
              <h4 className="text-xl font-semibold text-white mb-4">Quick Facts</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">3+</div>
                  <div className="text-white/80 text-sm">Years Coding</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">5+</div>
                  <div className="text-white/80 text-sm">Technologies</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">24/7</div>
                  <div className="text-white/80 text-sm">Learning Mode</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">∞</div>
                  <div className="text-white/80 text-sm">Curiosity Level</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;