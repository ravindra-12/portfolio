import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Code, Server, Settings } from "lucide-react";

interface SkillBarProps {
  skill: string;
  percentage: number;
  delay?: number;
}

function SkillBar({ skill, percentage, delay = 0 }: SkillBarProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(percentage);
    }, delay);

    return () => clearTimeout(timer);
  }, [percentage, delay]);

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-foreground font-medium">{skill}</span>
        <span className="text-muted-foreground">{percentage}%</span>
      </div>
      <div className="bg-muted rounded-full h-2">
        <div 
          className="skill-bar"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const frontendSkills = [
    { skill: 'React.js', percentage: 95 },
    { skill: 'React Native', percentage: 90 },
    { skill: 'JavaScript', percentage: 95 },
    { skill: 'TypeScript', percentage: 85 },
    { skill: 'TailwindCSS', percentage: 90 }
  ];

  const backendSkills = [
    { skill: 'Node.js', percentage: 92 },
    { skill: 'Express.js', percentage: 90 },
    { skill: 'Laravel', percentage: 85 },
    { skill: 'PHP', percentage: 80 },
    { skill: 'MySQL', percentage: 88 }
  ];

  const toolsSkills = [
    { skill: 'Git & GitHub', percentage: 90 },
    { skill: 'Docker', percentage: 75 },
    { skill: 'AWS', percentage: 70 },
    { skill: 'Bootstrap', percentage: 85 },
    { skill: 'MongoDB', percentage: 80 }
  ];

  const technologies = [
    { icon: '⚛️', name: 'React' },
    { icon: '🚀', name: 'Node.js' },
    { icon: '📜', name: 'JavaScript' },
    { icon: '🐘', name: 'PHP' },
    { icon: '🔥', name: 'Laravel' },
    { icon: '🎨', name: 'Bootstrap' },
    { icon: '🎯', name: 'CSS3' },
    { icon: '📊', name: 'Git' }
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Skills & Technologies</h2>
          <div className="section-divider mb-8"></div>
          <p className="text-xl text-muted-foreground">Technologies I work with to bring ideas to life</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Frontend Skills */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-effect rounded-xl p-6"
            data-testid="frontend-skills"
          >
            <div className="flex items-center mb-6">
              <Code className="text-3xl text-blue-400 mr-4 w-8 h-8" />
              <h3 className="text-2xl font-bold text-primary">Frontend</h3>
            </div>
            <div className="space-y-4">
              {frontendSkills.map((item, index) => (
                <SkillBar
                  key={item.skill}
                  skill={item.skill}
                  percentage={item.percentage}
                  delay={index * 200}
                />
              ))}
            </div>
          </motion.div>

          {/* Backend Skills */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-effect rounded-xl p-6"
            data-testid="backend-skills"
          >
            <div className="flex items-center mb-6">
              <Server className="text-3xl text-green-400 mr-4 w-8 h-8" />
              <h3 className="text-2xl font-bold text-primary">Backend</h3>
            </div>
            <div className="space-y-4">
              {backendSkills.map((item, index) => (
                <SkillBar
                  key={item.skill}
                  skill={item.skill}
                  percentage={item.percentage}
                  delay={index * 200 + 1000}
                />
              ))}
            </div>
          </motion.div>

          {/* Tools & DevOps */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-effect rounded-xl p-6 md:col-span-2 lg:col-span-1"
            data-testid="tools-skills"
          >
            <div className="flex items-center mb-6">
              <Settings className="text-3xl text-purple-400 mr-4 w-8 h-8" />
              <h3 className="text-2xl font-bold text-primary">Tools & DevOps</h3>
            </div>
            <div className="space-y-4">
              {toolsSkills.map((item, index) => (
                <SkillBar
                  key={item.skill}
                  skill={item.skill}
                  percentage={item.percentage}
                  delay={index * 200 + 2000}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Technology Icons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8 text-primary">Technologies I Work With</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="tech-icon glass-effect p-4 rounded-xl hover:scale-110 transition-all duration-300"
                data-testid={`tech-${tech.name.toLowerCase()}`}
              >
                <div className="text-4xl mb-2 text-center">{tech.icon}</div>
                <p className="text-xs text-center text-muted-foreground">{tech.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
