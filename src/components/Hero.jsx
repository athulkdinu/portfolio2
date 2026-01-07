import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const Hero = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const downloadResume = () => {
    const link = document.createElement('a')
    link.href = '/resume.pdf' // Update with your actual resume path
    link.download = 'Athul_K_Dinu_Resume.pdf'
    link.click()
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  // MERN stack skills only
  const skills = [
    'MongoDB',
    'Express.js',
    'React.js',
    'Node.js',
    'JavaScript',
    'TypeScript',
    'REST APIs',
  ]

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden pt-20"
    >
      {/* Subtle ambient glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft radial glows behind content */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-400 rounded-full filter blur-[120px] opacity-[0.08] animate-blob"></div>
        <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-indigo-400 rounded-full filter blur-[120px] opacity-[0.08] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-[550px] h-[550px] bg-violet-400 rounded-full filter blur-[120px] opacity-[0.08] animate-blob animation-delay-4000"></div>
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 via-transparent to-indigo-50/20"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 py-20">
        {mounted && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8 md:space-y-12"
          >
            <motion.div variants={itemVariants} className="space-y-4 md:space-y-6">
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl text-gray-600 font-medium"
              >
                Hi, I'm
              </motion.p>

              <motion.h1
                variants={itemVariants}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 leading-tight"
              >
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Athul K Dinu
                </span>
              </motion.h1>

              <motion.h2
                variants={itemVariants}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-700"
              >
                MERN Stack Developer
              </motion.h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light"
            >
              I build modern, responsive, and scalable web applications using the MERN stack.
              Passionate about creating clean user interfaces, robust backend APIs, and
              delivering efficient full-stack solutions.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center gap-3 md:gap-4 pt-4"
            >
              {skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="px-5 py-2.5 bg-white/90 backdrop-blur-md border border-gray-200/80 rounded-full text-sm md:text-base font-medium text-gray-700 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center px-10 py-4 text-base md:text-lg font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full transition-all duration-300 shadow-md hover:shadow-lg w-full sm:w-auto hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700"
              >
                View Projects
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={downloadResume}
                className="inline-flex items-center justify-center px-10 py-4 text-base md:text-lg font-semibold text-gray-700 bg-white/90 backdrop-blur-sm border-2 border-gray-200/60 rounded-full hover:border-blue-300/80 hover:text-blue-600 transition-all duration-300 shadow-sm hover:shadow-md w-full sm:w-auto"
              >
                Download Resume
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Hero
