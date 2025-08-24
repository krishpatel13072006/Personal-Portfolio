import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Code, Database, Globe, Shield } from "lucide-react";

const PortfolioSection = () => {
  const projects = [
    {
      title: "Leet Matric",
      category: "Web Application",
      description: "A comprehensive web application to track LeetCode user statistics with search functionality, animated progress bars, ranking details, and responsive UI design.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop&crop=center",
      technologies: ["HTML", "CSS", "JavaScript", "LeetCode API"],
      features: [
        "Real-time stats tracking",
        "Animated progress bars",
        "User search functionality",
        "Responsive design",
        "Interactive charts"
      ],
      links: {
        demo: "#",
        github: "https://github.com/krishpatel13072006/LeetMatrics-APP"
      },
      gradient: "bg-gradient-primary",
      icon: Code
    },
    {
      title: "FileEnc - Secure File System",
      category: "Desktop Application",
      description: "A secure file hiding and OTP authentication system built with Java, featuring encrypted file storage, email-based OTP verification, and command-line interface.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop&crop=center",
      technologies: ["Core Java", "MySQL", "JavaMail API", "JDBC", "CLI"],
      features: [
        "OTP authentication",
        "Secure file encryption",
        "MySQL integration",
        "Email notifications",
        "Command-line interface"
      ],
      links: {
        demo: "#",
        github: "https://github.com/krishpatel13072006/FileEncryption-Project--JAVA-"
      },
      gradient: "bg-gradient-accent",
      icon: Shield
    },
    {
      title: "Spotify Clone",
      category: "Web Application",
      description: "A music streaming web application clone with modern UI, playlist management, and responsive design using HTML, CSS, and JavaScript.",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop&crop=center",
      technologies: ["HTML", "CSS", "JavaScript", "Web Audio API", "Local Storage"],
      features: [
        "Music player interface",
        "Playlist management",
        "Search functionality",
        "Responsive design",
        "Modern UI/UX"
      ],
      links: {
        demo: "#",
        github: "#"
      },
      gradient: "bg-brand-secondary",
      icon: Globe
    },
    {
      title: "Personal Blog Website",
      category: "Web Application",
      description: "A fully responsive blog website with content management, modern design, and optimized performance for sharing thoughts and technical articles.",
      image: "https://img.freepik.com/free-photo/technology-communication-icons-symbols-concept_53876-120314.jpg?w=800&h=600&fit=crop&crop=center",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive Design", "SEO"],
      features: [
        "Content management",
        "SEO optimized",
        "Responsive layout",
        "Fast loading",
        "Modern typography"
      ],
      links: {
        demo: "#",
        github: "https://github.com/krishpatel13072006/Bolg_website-Project"
      },
      gradient: "bg-brand-accent",
      icon: Globe
    },
    {
      title: "Interactive Tic-Tac-Toe",
      category: "Game Application",
      description: "A classic tic-tac-toe game with interactive gameplay, score tracking, and clean user interface built with vanilla JavaScript.",
      image: "https://www.coolmathgames.com/sites/default/files/TicTacToe_OG-logo.jpg?w=800&h=600&fit=crop&crop=center",
      technologies: ["HTML", "CSS", "JavaScript", "Game Logic", "Local Storage"],
      features: [
        "Interactive gameplay",
        "Score tracking",
        "Clean UI design",
        "Game state management",
        "Responsive controls"
      ],
      links: {
        demo: "#",
        github: "https://github.com/krishpatel13072006/Tic-Tac-Toe"
      },
      gradient: "bg-gradient-primary",
      icon: Code
    },
    {
      title: "Currency Converter",
      category: "Utility Application",
      description: "A real-time currency converter application with live exchange rates, multiple currency support, and intuitive user interface.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop&crop=center",
      technologies: ["HTML", "CSS", "JavaScript", "Exchange Rate API", "Fetch API"],
      features: [
        "Real-time exchange rates",
        "Multiple currencies",
        "Historical data",
        "Responsive design",
        "Error handling"
      ],
      links: {
        demo: "#",
        github: "https://github.com/krishpatel13072006/Currency-Converter"
      },
      gradient: "bg-gradient-accent",
      icon: Database
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-surface-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            My <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A showcase of my recent projects demonstrating expertise in web development, 
            Java technologies, and modern programming practices
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="group bg-background rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-4">
                    {/* Overlay Buttons */}
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Demo
                      </Button>
                    </a>
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </Button>
                    </a>
                  </div>
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 text-text-primary text-sm font-medium rounded-full">
                    {project.category}
                  </span>
                </div>
                
                {/* Project Icon */}
                <div className={`absolute top-4 right-4 w-12 h-12 ${project.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                  <project.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              
              {/* Project Content */}
              <div className="p-8">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-text-primary group-hover:text-brand-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-text-secondary leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 bg-surface-secondary text-text-primary text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Features */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-text-primary">Key Features:</h4>
                    <div className="grid grid-cols-1 gap-1">
                      {project.features.slice(0, 3).map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-brand-accent rounded-full flex-shrink-0" />
                          <span className="text-text-secondary text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button variant="hero" size="sm" className="w-full">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </Button>
                    </a>
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        <Github className="w-4 h-4" />
                        Source Code
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="mt-16 text-center slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="bg-gradient-accent p-8 rounded-2xl shadow-accent">
            <h3 className="text-2xl font-bold text-white mb-4">
              Interested in working together?
            </h3>
            <p className="text-white/90 mb-6">
              I'm always open to discussing new opportunities and exciting projects.
            </p>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              Let's Talk
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
