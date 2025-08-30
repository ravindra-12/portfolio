import { motion } from "framer-motion";
import { Linkedin, Github, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { icon: <Linkedin className="w-6 h-6" />, href: '#', label: 'LinkedIn' },
    { icon: <Github className="w-6 h-6" />, href: '#', label: 'GitHub' },
    { icon: <Twitter className="w-6 h-6" />, href: '#', label: 'Twitter' },
    { icon: <Instagram className="w-6 h-6" />, href: '#', label: 'Instagram' }
  ];

  return (
    <footer className="py-12 px-4 glass-effect" data-testid="footer">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold gradient-text mb-4">Ravindra Murmu</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Full Stack Web Developer passionate about creating amazing digital experiences
          </p>
          <div className="flex justify-center space-x-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid={`footer-social-${link.label.toLowerCase()}`}
                aria-label={link.label}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
        
        <div className="section-divider mb-8"></div>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground"
        >
          &copy; 2024 Ravindra Murmu. All rights reserved. Built with ❤️ and modern web technologies.
        </motion.p>
      </div>
    </footer>
  );
}
