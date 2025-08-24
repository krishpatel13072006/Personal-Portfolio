import { Globe, Smartphone, Database, Code2, Palette, Zap } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description: "Building modern, responsive websites with clean UI/UX and optimal performance using latest technologies.",
      features: ["Responsive Design", "Modern Frameworks", "SEO Optimized", "Fast Loading"],
      gradient: "bg-gradient-primary"
    },
    {
      icon: Code2,
      title: "Full-Stack Applications", 
      description: "Creating complete web applications with robust backend systems and intuitive frontend interfaces.",
      features: ["Java Backend", "Database Integration", "API Development", "User Authentication"],
      gradient: "bg-gradient-accent"
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Ensuring your applications work seamlessly across all devices with mobile-first approach.",
      features: ["Mobile-First", "Cross-Browser", "Touch-Friendly", "Adaptive Layout"],
      gradient: "bg-brand-accent"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Optimizing applications for speed, efficiency, and better user experience.",
      features: ["Code Optimization", "Load Time Reduction", "Resource Management", "Caching Strategies"],
      gradient: "bg-gradient-accent"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Comprehensive web development services focused on creating exceptional digital experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="group bg-surface-secondary p-8 rounded-2xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 ${service.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-text-primary group-hover:text-brand-primary transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-text-secondary leading-relaxed">
                  {service.description}
                </p>
                
                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-brand-accent rounded-full flex-shrink-0" />
                      <span className="text-text-secondary text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="bg-gradient-primary p-8 rounded-2xl shadow-brand">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to start your project?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Let's collaborate to bring your ideas to life with modern web technologies and exceptional user experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-brand-accent text-white font-semibold rounded-xl hover:bg-brand-accent-light transition-colors duration-300 shadow-accent"
              >
                View My Work
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors duration-300 border border-white/30"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;