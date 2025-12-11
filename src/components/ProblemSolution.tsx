'use client'

import { motion } from 'framer-motion'
import { ExclamationTriangleIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

export default function ProblemSolution() {
  const problems = [
    {
      icon: ExclamationTriangleIcon,
      title: "Traditional Development Takes Too Long",
      description: "Building full-stack applications traditionally requires months of development time and specialized technical skills."
    },
    {
      icon: ExclamationTriangleIcon,
      title: "Steep Learning Curve",
      description: "Learning multiple programming languages, frameworks, and deployment pipelines creates barriers for non-technical creators."
    },
    {
      icon: ExclamationTriangleIcon,
      title: "High Development Costs",
      description: "Hiring developers and maintaining complex tech stacks leads to prohibitive costs for small businesses and startups."
    },
    {
      icon: ExclamationTriangleIcon,
      title: "Deployment Complexity",
      description: "Setting up hosting, databases, and infrastructure adds unnecessary complexity to getting your app live."
    }
  ]

  const solutions = [
    {
      icon: CheckCircleIcon,
      title: "Visual Drag-and-Drop Builder",
      description: "Create full-stack applications using an intuitive visual interface. No coding required."
    },
    {
      icon: CheckCircleIcon,
      title: "Pre-built Templates & Components",
      description: "Start with professionally designed templates and customize them to match your vision."
    },
    {
      icon: CheckCircleIcon,
      title: "One-Click Deployment",
      description: "Deploy your application to production with a single click. Focus on your idea, not infrastructure."
    },
    {
      icon: CheckCircleIcon,
      title: "Full-Stack Built-in",
      description: "Backend, frontend, database, and authentication - everything you need is included and configured."
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Why Traditional App Development is Broken
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Building applications the traditional way is slow, expensive, and requires deep technical expertise. 
            There has to be a better way.
          </motion.p>
        </div>

        {/* Problems */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">The Current Problems</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <problem.icon className="h-8 w-8 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{problem.title}</h4>
                    <p className="text-gray-600">{problem.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Solution */}
        <div className="relative">
          {/* Arrow pointing down */}
          <div className="flex justify-center mb-12">
            <div className="bg-indigo-600 rounded-full p-3">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">The Titenium Engine Solution</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We reimagined app development from the ground up to make it accessible, fast, and powerful for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <solution.icon className="h-8 w-8 text-green-500" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">{solution.title}</h4>
                    <p className="text-gray-600">{solution.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200">
            See How It Works
          </button>
        </motion.div>
      </div>
    </section>
  )
}