'use client'
import { motion } from 'framer-motion'
import { SiNextdotjs, SiReact, SiPython, SiTensorflow } from 'react-icons/si'

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '2+', icon: '🚀' },
    { label: 'Projects Built', value: '25+', icon: '💻' },
    { label: 'Technologies', value: '30+', icon: '⚡' },
    { label: 'Happy Clients', value: '10+', icon: '😊' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="about" className="relative py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl">
            I'm a passionate full-stack developer and AI/ML engineer with a keen eye for design.
            Currently pursuing B.Tech in Computer Science at Assam Royal Global University.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Left Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.p variants={itemVariants} className="text-gray-300 leading-relaxed">
              With expertise spanning full-stack development, artificial intelligence, and creative design,
              I create end-to-end solutions that push the boundaries of what's possible on the web.
            </motion.p>

            <motion.p variants={itemVariants} className="text-gray-300 leading-relaxed">
              My journey has equipped me with a unique blend of technical skills and creative thinking,
              allowing me to bridge the gap between complex engineering and beautiful user experiences.
            </motion.p>

            <motion.p variants={itemVariants} className="text-gray-300 leading-relaxed">
              When I'm not coding, you'll find me exploring the intersection of technology and cinematography,
              or diving deep into the latest advancements in generative AI.
            </motion.p>
          </motion.div>

          {/* Right Column - Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5, scale: 1.05 }}
                className="p-6 rounded-xl border border-primary/20 backdrop-blur-sm glow-primary"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About