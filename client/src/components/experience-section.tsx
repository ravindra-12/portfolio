import { motion } from "framer-motion";
import { Briefcase, CheckCircle, Building } from "lucide-react";

export default function ExperienceSection() {
  const achievements = [
    'Developed and maintained full-stack web applications',
    'Collaborated with cross-functional teams',
    'Implemented responsive design principles',
    'Optimized application performance and user experience'
  ];

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Experience</h2>
          <div className="section-divider mb-8"></div>
          <p className="text-xl text-muted-foreground">My professional journey and achievements</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-600 transform md:-translate-x-1/2"></div>

          {/* Experience Item */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mb-12"
            data-testid="experience-item"
          >
            <div className="flex items-center mb-4">
              <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full transform md:-translate-x-1/2 flex items-center justify-center">
                <Briefcase className="text-white text-sm w-4 h-4" />
              </div>
            </div>
            
            <div className="md:flex md:items-center">
              <div className="md:w-1/2 md:pr-8 mb-4 md:mb-0">
                <div className="ml-16 md:ml-0 md:text-right">
                  <span className="inline-block px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full text-sm text-blue-300 mb-2">
                    Feb 2023 - Present
                  </span>
                  <p className="text-muted-foreground">2 years 7 months</p>
                </div>
              </div>
              
              <div className="md:w-1/2 md:pl-8">
                <div className="ml-16 md:ml-0">
                  <div className="glass-effect rounded-xl p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                        <Building className="text-white w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary">Full-stack Developer</h3>
                        <p className="text-muted-foreground">Murmu Software Infotech</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">Ranchi, Jharkhand, India · On-site</p>
                    <div className="space-y-2">
                      {achievements.map((achievement, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="flex items-center"
                          data-testid={`achievement-${index}`}
                        >
                          <CheckCircle className="text-green-400 mr-2 w-4 h-4 flex-shrink-0" />
                          <span className="text-foreground">{achievement}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
