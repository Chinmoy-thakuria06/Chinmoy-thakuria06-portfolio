'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { 
  FaLinkedin, 
  FaGithub, 
  FaInstagram, 
  FaTwitter 
} from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const contactInfo = [
    {
      icon: FiMail,
      label: 'Email',
      value: 'chinmoyt2006@gmail.com',
      href: 'mailto:chinmoyt2006@gmail.com',
    },
    {
      icon: FiPhone,
      label: 'Phone',
      value: '+91 XXXXXXXXXX',
      href: '#',
    },
    {
      icon: FiMapPin,
      label: 'Location',
      value: 'Assam, India',
      href: '#',
    },
  ]

  const socialLinks = [
    { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaGithub, href: 'https://github.com/Chinmoy-thakuria06', label: 'GitHub' },
    { icon: FaInstagram, href: 'https://instagram.com/_justchinmoy_', label: 'Instagram' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="contact" className="relative py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities.
            Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            return (
              <motion.a
                key={index}
                href={info.href}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="p-6 rounded-xl border border-primary/20 backdrop-blur-sm glow-primary hover:border-primary/50 transition-all"
              >
                <Icon size={32} className="text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{info.label}</h3>
                <p className="text-gray-400">{info.value}</p>
              </motion.a>
            )
          })}
        </div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto p-8 rounded-xl border border-primary/20 backdrop-blur-sm glow-secondary"
        >
          <div className="mb-6">
            <label className="block text-white font-semibold mb-2">Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-dark/50 border border-primary/20 text-white placeholder-gray-500 focus:border-primary/50 focus:outline-none transition-all"
            />
          </div>

          <div className="mb-6">
            <label className="block text-white font-semibold mb-2">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-dark/50 border border-primary/20 text-white placeholder-gray-500 focus:border-primary/50 focus:outline-none transition-all"
            />
          </div>

          <div className="mb-6">
            <label className="block text-white font-semibold mb-2">Message</label>
            <textarea
              placeholder="Your message..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-dark/50 border border-primary/20 text-white placeholder-gray-500 focus:border-primary/50 focus:outline-none transition-all resize-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 217, 255, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full btn-primary py-4 text-lg font-semibold"
          >
            Send Message
          </motion.button>
        </motion.form>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center gap-8"
        >
          {socialLinks.map((link, index) => {
            const Icon = link.icon
            return (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 rounded-full border border-primary/20 text-primary hover:border-primary/50 hover:text-primary hover:bg-primary/10 transition-all"
              >
                <Icon size={24} />
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Contact