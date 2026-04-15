'use client'
import { motion } from 'framer-motion'
import {
  SiPython, SiJavascript, SiTypescript, SiReact, SiNextdotjs,
  SiTensorflow, SiPytorch, SiMongodb, SiPostgresql, SiDocker,
  SiAws, SiGithub, SiFigma, SiBlender
} from 'react-icons/si'

const Skills = () => {
  const skillCategories = [
    {
      title: '💻 Languages',
      skills: ['Python', 'JavaScript', 'TypeScript', 'C++', 'Java', 'Go', 'Rust'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: '🌐 Frontend',
      skills: ['React', 'Next.js', 'Vue', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
      color: 'from-cyan-500 to-blue-500'
    },
    {
      title: '⚙️ Backend',
      skills: ['Node.js', 'FastAPI', 'Django', 'PostgreSQL', 'MongoDB', 'Redis'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: '🤖 AI/ML',
      skills: ['TensorFlow', 'PyTorch', 'LangChain', 'HuggingFace', 'Scikit-Learn', 'OpenCV'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: '☁️ DevOps',
      skills: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'CI/CD', 'Linux'],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: '🎨 Design',
      skills: ['Figma', 'Photoshop', 'After Effects', 'Blender', 'UI/UX', 'Cinematography'],
      color: 'from-pink-500 to-rose-500'
    },
  ]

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
    <section id="skills" className="relative py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-gray-400 text-lg">
            A comprehensive toolkit for building modern applications
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="p-6 rounded-xl border border-primary/20 backdrop-blur-sm glow-secondary hover:border-primary/50 transition-all"
            >
              <h3 className="text-xl font-bold mb-4 gradient-text">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.1 }}
                    className="px-3 py-1 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-sm text-primary cursor-pointer hover:border-primary/50 transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills