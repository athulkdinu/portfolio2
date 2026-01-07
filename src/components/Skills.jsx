import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React', icon: '⚛️' },
        { name: 'JavaScript', icon: '📜' },
        { name: 'TypeScript', icon: '📘' },
        { name: 'Tailwind CSS', icon: '💨' },
        { name: 'HTML', icon: '🧱' },
        { name: 'CSS', icon: '🎨' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: '🟢' },
        { name: 'Express.js', icon: '🚀' },
        { name: 'REST APIs', icon: '🔌' },
        { name: 'JWT', icon: '🔐' },
      ],
    },
    {
      title: 'Database & Tools',
      skills: [
        { name: 'MongoDB', icon: '🍃' },
        { name: 'Git & GitHub', icon: '🔀' },
        { name: 'JSON Server', icon: '🧪' },
      ],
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

  const categoryVariants = {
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

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section
      id="skills"
      className="py-24 md:py-32 lg:py-40 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/40"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="space-y-16"
        >
          <motion.div
            variants={categoryVariants}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
              My{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                variants={categoryVariants}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200/50 hover:border-blue-300/50 hover:-translate-y-1"
              >
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-gray-200">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      variants={skillVariants}
                      whileHover={{ scale: 1.05 }}
                      className="flex flex-col items-center justify-center p-5 bg-gradient-to-br from-gray-50 to-blue-50/60 rounded-xl hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border border-gray-200/50 hover:border-blue-300 hover:shadow-md"
                    >
                      <span className="text-4xl mb-3">{skill.icon}</span>
                      <span className="text-sm md:text-base font-semibold text-gray-800 text-center">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
