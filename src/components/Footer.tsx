import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      name: "GitHub",
      icon: Github,
      url: "http://github.com/krishpatel13072006",
      color: "hover:text-gray-900"
    },
    {
      name: "LinkedIn", 
      icon: Linkedin,
      url: "www.linkedin.com/in/krish-patel-a7955234b",
      color: "hover:text-blue-600"
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: "#", 
      color: "hover:text-blue-400"
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:krishpatelhacker.13579@example.com",
      color: "hover:text-brand-accent"
    }
  ];

  const quickLinks = [
    { name: 'About', href: 'about' },
    { name: 'Skills', href: 'skills' },
    { name: 'Services', href: 'services' },
    { name: 'Portfolio', href: 'portfolio' },
    { name: 'Contact', href: 'contact' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-secondary border-t border-border">
      <div className="container mx-auto px-6">
        
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold gradient-text">Krish.dev</h3>
              <p className="text-text-secondary leading-relaxed max-w-md">
                Passionate web developer specializing in Java technologies and modern web development. 
                Creating exceptional digital experiences with clean code and innovative solutions.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="space-y-3">
              <h4 className="font-semibold text-text-primary">Connect with me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className={`w-10 h-10 bg-background rounded-xl flex items-center justify-center text-text-secondary transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${social.color}`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-text-primary">Quick Links</h4>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {quickLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="text-text-secondary hover:text-brand-primary transition-colors duration-300 text-left"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-text-primary">Get In Touch</h4>
            <div className="space-y-3 text-text-secondary">
              <p>krish.patel@example.com</p>
              <p>Ahmedabad, Gujarat</p>
              <p>India</p>
            </div>
            
            {/* Availability Status */}
            <div className="flex items-center gap-2 mt-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-text-primary font-medium">Available for projects</span>
            </div>
          </div>
        </div>
        
        {/* Newsletter/CTA Section */}
        <div className="py-8 border-t border-border">
          <div className="bg-gradient-primary p-8 rounded-2xl text-center shadow-brand">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to start your project?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Let's collaborate and bring your ideas to life with cutting-edge web technologies.
            </p>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 bg-brand-accent text-white font-semibold rounded-xl hover:bg-brand-accent-light transition-colors duration-300 shadow-accent"
            >
              Let's Work Together
            </button>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="py-8 border-t border-border flex flex-col md:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-text-secondary">
            <span>© 2024 Krish Patel. Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
          </div>
          
          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-brand-primary text-white rounded-xl flex items-center justify-center hover:bg-brand-primary/90 transition-colors duration-300 hover:-translate-y-1"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;