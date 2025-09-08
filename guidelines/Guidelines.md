import { motion } from "motion/react";

export function Contact() {
  const contactInfo = [
    {
      type: 'email',
      label: 'Email',
      value: 'Ahmedali51367@gmail.com',
      href: 'mailto:Ahmedali51367@gmail.com',
      icon: '✉️'
    },
    {
      type: 'phone',
      label: 'Phone',
      value: '+91-9701062341',
      href: 'tel:+919701062341',
      icon: '📱'
    },
    {
      type: 'location',
      label: 'Location',
      value: 'Surampalem, India',
      href: null,
      icon: '📍'
    }
  ];

  const socialLinks = [
    {
      platform: 'GitHub',
      href: 'https://github.com/sahmed730',
      icon: '🔗',
      color: 'hover:text-chart-1'
    },
    {
      platform: 'LinkedIn',
      href: 'https://linkedin.com/in/SAhmed730',
      icon: '💼',
      color: 'hover:text-chart-2'
    },
    {
      platform: 'Email',
      href: 'mailto:Ahmedali51367@gmail.com',
      icon: '✉️',
      color: 'hover:text-chart-3'
    }
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-6"
      id="contact"
    >
      <div className="flex items-center space-x-3">
        <div className="w-8 h-px bg-chart-5"></div>
        <h2 className="text-foreground text-xl font-medium">Let's Connect</h2>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 space-y-6">
        {/* Availability Status */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex items-center space-x-3 p-4 bg-chart-1/10 rounded-lg border border-chart-1/20"
        >
          <div className="w-2 h-2 bg-chart-1 rounded-full animate-pulse"></div>
          <div className="space-y-1">
            <p className="text-foreground font-medium text-sm">Open to Opportunities</p>
            <p className="text-muted-foreground text-xs">Available for internships and data projects</p>
          </div>
        </motion.div>

        {/* Contact Information */}
        <div className="space-y-4">
          {contactInfo.map((contact, index) => (
            <motion.div
              key={contact.type}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + (index * 0.05) }}
              viewport={{ once: true }}
              className="flex items-center space-x-4 group"
            >
              <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center group-hover:bg-chart-1 group-hover:text-white transition-all duration-200">
                <span className="text-lg">{contact.icon}</span>
              </div>
              <div className="flex-1">
                <p className="text-muted-foreground text-xs uppercase tracking-wide">{contact.label}</p>
                {contact.href ? (
                  <a
                    href={contact.href}
                    className="text-foreground hover:text-chart-1 transition-colors duration-200 font-medium"
                  >
                    {contact.value}
                  </a>
                ) : (
                  <p className="text-foreground font-medium">{contact.value}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="pt-6 border-t border-border/50"
        >
          <p className="text-muted-foreground text-sm mb-4">Connect with me</p>
          <div className="flex space-x-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.3 + (index * 0.05) }}
                viewport={{ once: true }}
                className={`w-12 h-12 bg-muted rounded-lg flex items-center justify-center hover:bg-muted/80 text-muted-foreground ${social.color} transition-all duration-200 hover:scale-105`}
              >
                <span className="text-lg">{social.icon}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-chart-1 hover:scale-105 transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
        >
          Get In Touch
        </motion.button>
      </div>
    </motion.section>
  )
}