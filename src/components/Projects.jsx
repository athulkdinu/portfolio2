import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import smartHospitalImg from '../assets/Screenshot 2026-01-07 183013.png'
import smartCampusImg from '../assets/Screenshot 2026-01-07 183248.png'
import tripTrackerImg from '../assets/Screenshot 2026-01-07 183345.png'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const projects = [
    {
      title: 'Smart Hospital Management System',
      description:
        'A web-based hospital management system designed to manage patients, doctors, appointments, and medical records efficiently. The application focuses on improving hospital workflow and user experience.',
      problem:
        'Hospitals faced difficulty managing patient records and appointments manually.',
      solution:
        'Developed a centralized system to handle hospital operations digitally and efficiently.',
      techStack: ['React', 'JSON Server', 'Tailwind CSS', 'REST API'],
      github: 'https://github.com/athulkdinu/Smart_Hospital',
      live: 'https://smart-hospital-kywp.vercel.app/',
      thumbnail: smartHospitalImg,
    },
    {
      title: 'Smart Campus Management System',
      description:
        'A full-stack MERN application designed to manage campus-related activities such as student information, course management, notifications, and administrative operations.',
      problem:
        'Campus management systems were fragmented and inefficient.',
      solution:
        'Built a unified MERN stack platform for smooth communication and data management.',
      techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'REST API'],
      github: 'https://github.com/athulkdinu/smartcampus_frontend',
      live: 'https://smartcampus-frontend-six.vercel.app/',
      thumbnail: tripTrackerImg,
     
    },
    {
      title: 'Travel Trip Tracker',
      description:
        'A React-based travel planning application that helps users track trips, manage destinations, and organize travel schedules in a simple and user-friendly interface.',
      problem:
        'Travelers needed a simple way to organize and track trip details.',
      solution:
        'Created a clean and interactive trip tracking app using React and mock APIs.',
      techStack: ['React', 'JSON Server', 'Tailwind CSS', 'REST API'],
      github: 'https://github.com/athulkdinu/Travelfrontend',
      live: 'https://travelfrontend-xi.vercel.app/',
      thumbnail: smartCampusImg,
     
    },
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="projects" className="py-24 md:py-32 lg:py-40 bg-white relative overflow-hidden">
      {/* Subtle ambient glow effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[700px] h-[700px] bg-violet-300 rounded-full filter blur-[140px] opacity-[0.06]"></div>
        <div className="absolute bottom-1/3 left-1/4 w-[650px] h-[650px] bg-blue-300 rounded-full filter blur-[140px] opacity-[0.06]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-50/10 to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
          className="space-y-16"
        >
          <motion.div variants={cardVariants} className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
              My{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200/60 relative group"
              >
                {/* Subtle glow on hover */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/0 via-indigo-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:via-indigo-500/10 group-hover:to-purple-500/10 rounded-2xl blur transition-all duration-500 -z-10"></div>
                <div className="h-48 md:h-56 overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="p-6 md:p-8 space-y-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Challenge:</span>{' '}
                      {project.problem}
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Solution:</span>{' '}
                      {project.solution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-3 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200/60 text-gray-700 font-semibold transition-all duration-300 hover:shadow-md"
                    >
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:shadow-lg transition-all duration-300 hover:from-blue-700 hover:to-indigo-700"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
