import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const highlights = [
    'Full-stack web development using the MERN stack',
    'Building responsive and user-friendly interfaces with React',
    'Developing secure and scalable backend APIs using Node.js and Express',
    'Working with MongoDB for efficient data management',
    'Writing clean, maintainable, and reusable code',
    'Continuous learning and improving development skills',
  ]

  return (
    <section
      id="about"
      className="py-24 md:py-32 lg:py-40 bg-white relative overflow-hidden"
    >
      {/* Subtle ambient glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-[700px] h-[700px] bg-indigo-300 rounded-full filter blur-[140px] opacity-[0.06]"></div>
        <div className="absolute bottom-1/3 right-1/3 w-[600px] h-[600px] bg-blue-300 rounded-full filter blur-[140px] opacity-[0.06]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-50/10 to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="space-y-16"
        >
          <motion.div
            variants={itemVariants}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
              About <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="max-w-4xl mx-auto space-y-8"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 lg:p-16 shadow-lg border border-gray-200/60 relative">
              {/* Subtle ambient glow behind content */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400/8 via-indigo-400/8 to-purple-400/8 rounded-3xl blur-xl -z-10"></div>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 max-w-3xl mx-auto">
                I am a passionate MERN Stack Developer with a strong interest in building modern
                and scalable web applications. I enjoy working on both frontend and backend
                development, creating responsive user interfaces, and developing efficient APIs.
                I focus on writing clean code and building applications that provide a smooth
                and reliable user experience.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-10">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/50 transition-colors duration-300"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mt-0.5">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-base md:text-lg text-gray-700 leading-relaxed font-medium">
                      {highlight}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
