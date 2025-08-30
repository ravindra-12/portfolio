import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Twitter, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await apiRequest('POST', '/api/contact', formData);
      toast({
        title: "Message sent successfully!",
        description: "Thank you for your message. I will get back to you soon.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again later or contact me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-white" />,
      label: 'Email',
      value: 'ravindra@murmusoftware.com',
      colors: 'from-blue-500 to-purple-600'
    },
    {
      icon: <Phone className="w-6 h-6 text-white" />,
      label: 'Phone',
      value: '+91 98765 43210',
      colors: 'from-green-500 to-blue-600'
    },
    {
      icon: <MapPin className="w-6 h-6 text-white" />,
      label: 'Location',
      value: 'Ranchi, Jharkhand, India',
      colors: 'from-purple-500 to-pink-600'
    }
  ];

  const socialLinks = [
    { icon: <Linkedin className="w-5 h-5 text-white" />, colors: 'from-blue-500 to-blue-600', href: '#' },
    { icon: <Github className="w-5 h-5 text-white" />, colors: 'from-gray-700 to-gray-800', href: '#' },
    { icon: <Twitter className="w-5 h-5 text-white" />, colors: 'from-blue-400 to-blue-500', href: '#' },
    { icon: <Instagram className="w-5 h-5 text-white" />, colors: 'from-pink-500 to-purple-600', href: '#' }
  ];

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">Get In Touch</h2>
          <div className="section-divider mb-8"></div>
          <p className="text-xl text-muted-foreground">
            Let's discuss your next project or just say hello!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-2xl font-bold text-primary mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center"
                    data-testid={`contact-${info.label.toLowerCase()}`}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${info.colors} rounded-lg flex items-center justify-center mr-4`}>
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-foreground font-medium">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold text-primary mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-10 h-10 bg-gradient-to-r ${social.colors} rounded-lg flex items-center justify-center transition-transform`}
                      data-testid={`social-link-${index}`}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-effect rounded-xl p-6"
          >
            <h3 className="text-2xl font-bold text-primary mb-6">Send Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
              <div>
                <Label htmlFor="name" className="text-foreground font-medium">Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
                  className="mt-2 bg-input border-border text-foreground placeholder:text-muted-foreground"
                  data-testid="input-name"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-foreground font-medium">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                  required
                  className="mt-2 bg-input border-border text-foreground placeholder:text-muted-foreground"
                  data-testid="input-email"
                />
              </div>
              <div>
                <Label htmlFor="subject" className="text-foreground font-medium">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Project inquiry"
                  required
                  className="mt-2 bg-input border-border text-foreground placeholder:text-muted-foreground"
                  data-testid="input-subject"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-foreground font-medium">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project..."
                  required
                  className="mt-2 bg-input border-border text-foreground placeholder:text-muted-foreground resize-none"
                  data-testid="textarea-message"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full gradient-button text-white py-3 px-6 rounded-lg font-semibold text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="submit-button"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    Send Message
                  </div>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
