'use client'
import { motion } from 'framer-motion'
import { HiArrowTopRightOnSquare } from 'react-icons/hi2'

interface ProjectCardProps {
  project: {
    title: string
    description: string
    tags: string[]
    color: string
    icon: string
  }
  index: number
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative h-full p-6 rounded-xl border border-primary/20 backdrop-blur-sm overflow-hidden cursor-pointer"
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="text-5xl mb-4">{project.icon}</div>

        {/* Title */}
        <h3 className="text-2xl font-bold mb-3 text-white group-hover:gradient-text transition-all">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary border border-primary/20"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Link */}
        <motion.button
          whileHover={{ x: 5 }}
          className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all"
        >
          View Project
          <HiArrowTopRightOnSquare size={18} />
        </motion.button>
      </div>

      {/* Border Glow */}
      <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/30 rounded-xl transition-all duration-300" />
    </motion.div>
  )
}

export default ProjectCard