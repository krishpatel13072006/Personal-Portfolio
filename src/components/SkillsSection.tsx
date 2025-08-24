import { Code, Database, Palette, Wrench } from "lucide-react";
const SkillsSection = () => {
  const skillCategories = [{
    title: "Frontend Development",
    icon: Palette,
    color: "bg-gradient-primary",
    skills: [{
      name: "HTML/CSS",
      level: 95
    }, {
      name: "JavaScript",
      level: 88
    }, {
      name: "React.js",
      level: 82
    }, {
      name: "Tailwind CSS",
      level: 90
    }]
  }, {
    title: "Backend Development",
    icon: Code,
    color: "bg-gradient-accent",
    skills: [{
      name: "Java",
      level: 92
    }, {
      name: "JDBC",
      level: 88
    }, {
      name: "JSP & Servlets",
      level: 85
    }, {
      name: "RESTful APIs",
      level: 80
    }]
  }, {
    title: "Database & Tools",
    icon: Database,
    color: "bg-brand-secondary",
    skills: [{
      name: "MySQL",
      level: 90
    }, {
      name: "SQL",
      level: 88
    }, {
      name: "Git & GitHub",
      level: 85
    }, {
      name: "VS Code",
      level: 95
    }]
  }, {
    title: "Core Programming",
    icon: Wrench,
    color: "bg-brand-accent",
    skills: [{
      name: "C/C++",
      level: 85
    }, {
      name: "Python",
      level: 78
    }, {
      name: "DSA",
      level: 82
    }, {
      name: "Problem Solving",
      level: 88
    }]
  }];
  const SkillBar = ({
    skill,
    delay = 0
  }: {
    skill: {
      name: string;
      level: number;
    };
    delay?: number;
  }) => <div className="space-y-2" style={{
    animationDelay: `${delay}s`
  }}>
      <div className="flex justify-between items-center">
        <span className="text-text-primary font-medium">{skill.name}</span>
        
      </div>
      
    </div>;
  return <section id="skills" className="py-20 bg-surface-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 slide-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and the technologies I work with
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {skillCategories.map((category, categoryIndex) => <div key={category.title} className="bg-background p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 slide-up" style={{
          animationDelay: `${categoryIndex * 0.1}s`
        }}>
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-4 ${category.color} rounded-xl shadow-lg`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-text-primary">{category.title}</h3>
              </div>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => <SkillBar key={skill.name} skill={skill} delay={categoryIndex * 0.1 + skillIndex * 0.05} />)}
              </div>
            </div>)}
        </div>

        {/* Additional Skills Cloud */}
        <div className="mt-16 text-center slide-up" style={{
        animationDelay: '0.4s'
      }}>
          
          
        </div>
      </div>
    </section>;
};
export default SkillsSection;