'use client'
import { motion } from 'framer-motion'
import ProjectCard from '@/components/ProjectCard'

const Projects = () => {
  const projects = [
    {
      title: 'AI-Powered Content Generator',
      description: 'A full-stack SaaS platform that generates marketing content using LLMs with a beautiful React frontend.',
      tags: ['Next.js', 'TensorFlow', 'Stripe', 'PostgreSQL'],
      color: 'from-blue-500 to-cyan-500',
      icon: '🤖',
    },
    {
      title: 'Real-Time Collaboration Dashboard',
      description: 'WebSocket-based real-time dashboard for team collaboration with 3D data visualization.',
      tags: ['React', 'Node.js', 'WebSocket', 'Three.js'],
      color: 'from-purple-500 to-pink-500',
      icon: '📊',
    },
    {
      title: 'Computer Vision Pipeline',
      description: 'Advanced ML pipeline for object detection and image processing using state-of-the-art models.',
      tags: ['PyTorch', 'OpenCV', 'FastAPI', 'Docker'],
      color: 'from-green-500 to-emerald-500',
      icon: '👁️',
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce solution with payment gateway, inventory management, and analytics.',
      tags: ['Next.js', 'Stripe', 'MongoDB', 'AWS'],
      color: 'from-orange-500 to-red-500',
      icon: '🛍️',
    },
    {
      title: 'UI Component Library',
      description: 'Open-source reusable component library with 50+ animated components and full documentation.',
      tags: ['React', 'Tailwind', 'Storybook', 'TypeScript'],
      color: 'from-yellow-500 to-orange-500',
      icon: '🎨',
    },
    {
      title: 'Cinematic Video Editor',
      description: 'Browser-based video editing tool with real-time effects, transitions, and audio mixing.',
      tags: ['WebGL', 'FFmpeg', 'React', 'Canvas API'],
      color: 'from-pink-500 to-rose-500',
      icon: '🎬',
    },
  ]

  return (
    <section id="projects" className="relative py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Showcasing my best work across various domains
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects