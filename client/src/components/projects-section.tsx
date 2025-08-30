import { motion } from "framer-motion";
import { ExternalLink, Github, ShoppingCart, CheckSquare, BarChart } from "lucide-react";

export default function ProjectsSection() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution built with React.js, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard.',
      icon: <ShoppingCart className="w-16 h-16 text-blue-400" />,
      technologies: ['React.js', 'Node.js', 'MongoDB'],
      colors: 'from-blue-500/20 to-purple-600/20'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      icon: <CheckSquare className="w-16 h-16 text-green-400" />,
      technologies: ['React.js', 'Express.js', 'Socket.io'],
      colors: 'from-green-500/20 to-blue-600/20'
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: 'Comprehensive analytics dashboard with data visualization, real-time metrics, and customizable reports for business insights.',
      icon: <BarChart className="w-16 h-16 text-purple-400" />,
      technologies: ['React.js', 'Laravel', 'MySQL'],
      colors: 'from-purple-500/20 to-pink-600/20'
    }
  ];

  const techColors: Record<string, string> = {
    'React.js': 'bg-blue-500/20 text-blue-300',
    'Node.js': 'bg-green-500/20 text-green-300',
    'MongoDB': 'bg-purple-500/20 text-purple-300',
    'Express.js': 'bg-yellow-500/20 text-yellow-300',
    'Socket.io': 'bg-red-500/20 text-red-300',
    'Laravel': 'bg-orange-500/20 text-orange-300',
    'MySQL': 'bg-blue-600/20 text-blue-300'
  };

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Featured Projects</h2>
          <div className="section-divider mb-8"></div>
          <p className="text-xl text-muted-foreground">Some of my recent work that I'm proud of</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-effect rounded-xl overflow-hidden group hover:scale-105 transition-all duration-300"
              data-testid={`project-${project.id}`}
            >
              <div className={`h-48 bg-gradient-to-br ${project.colors} flex items-center justify-center`}>
                {project.icon}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2 py-1 rounded text-xs font-medium ${techColors[tech]}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button 
                    className="flex-1 gradient-button text-white py-2 px-4 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:scale-105 transition-transform"
                    data-testid={`project-${project.id}-demo`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </button>
                  <button 
                    className="flex-1 border border-primary text-primary py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary hover:text-background transition-all flex items-center justify-center gap-2"
                    data-testid={`project-${project.id}-github`}
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <button 
            className="gradient-button px-8 py-4 rounded-full text-white font-semibold text-lg shadow-lg flex items-center gap-2 mx-auto hover:scale-105 transition-transform"
            data-testid="view-all-projects"
          >
            <Github className="w-5 h-5" />
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  );
}
