import { motion } from "framer-motion";
import { User, Briefcase, Target, Database } from "lucide-react";

export default function AboutSection() {
  const specializations = [
    { icon: <User className="text-blue-400" />, label: 'Frontend' },
    { icon: <Database className="text-purple-400" />, label: 'Backend' },
    { icon: <Database className="text-green-400" />, label: 'Database' },
    { icon: <Briefcase className="text-orange-400" />, label: 'DevOps' }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">About Me</h2>
          <div className="section-divider mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate and results-driven Full Stack Web Developer with expertise in a diverse range of technologies
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="glass-effect rounded-2xl p-8 h-96 flex items-center justify-center">
                <User className="w-32 h-32 text-muted-foreground" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-80 blur-lg"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-effect rounded-xl p-6" data-testid="professional-summary">
              <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2">
                <Target className="w-6 h-6" />
                Professional Summary
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Proficient in both frontend and backend development, specializing in Express.js, Next.js, Node.js, and React.js. 
                Skilled in working with SQL and NoSQL databases, including MongoDB, to ensure robust data management.
              </p>
            </div>

            <div className="glass-effect rounded-xl p-6" data-testid="current-role">
              <h3 className="text-2xl font-bold mb-4 text-primary flex items-center gap-2">
                <Briefcase className="w-6 h-6" />
                Current Role
              </h3>
              <div className="space-y-2">
                <p className="font-semibold text-foreground">Full-stack Developer at Murmu Software Infotech</p>
                <p className="text-muted-foreground">Feb 2023 - Present · 2 yrs 7 mos</p>
                <p className="text-muted-foreground">Ranchi, Jharkhand, India · On-site</p>
              </div>
            </div>

            <div className="glass-effect rounded-xl p-6" data-testid="specializations">
              <h3 className="text-2xl font-bold mb-4 text-primary">Specializations</h3>
              <div className="grid grid-cols-2 gap-4">
                {specializations.map((spec, index) => (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="text-center p-3 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-lg hover:scale-105 transition-transform"
                    data-testid={`specialization-${spec.label.toLowerCase()}`}
                  >
                    <div className="flex justify-center mb-2 text-2xl">
                      {spec.icon}
                    </div>
                    <p className="text-sm font-medium">{spec.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
