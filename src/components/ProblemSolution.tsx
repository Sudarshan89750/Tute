'use client'

import { motion } from 'framer-motion'

export default function ProblemSolution() {

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Featured Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=500&fit=crop" 
                alt="Visual app building" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Icon */}
            <div className="absolute -top-6 -right-6 bg-teal-600 p-4 rounded-full shadow-xl">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">What We Serve</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                The art of creating solutions: how to use empathy and creativity 
                to build full-stack applications that make a real impact.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="space-y-4">
              {[
                {
                  title: "Visual App Builder",
                  description: "Drag-and-drop interface for creating full-stack applications without coding knowledge"
                },
                {
                  title: "Lifelong Learning",
                  description: "Continuous skill development with up-to-date templates and industry best practices"
                },
                {
                  title: "Complete Full-Stack",
                  description: "Everything included - frontend, backend, database, and deployment infrastructure"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-teal-700 rounded-2xl p-6 text-white"
                >
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-teal-100 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
            >
              Explore Features
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}