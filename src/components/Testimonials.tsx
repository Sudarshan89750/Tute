'use client'

import { motion } from 'framer-motion'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Martinez",
      role: "Founder & CEO"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Designer"
    },
    {
      id: 3,
      name: "Emily Johnson",
      role: "Marketing Director"
    },
    {
      id: 4,
      name: "David Rodriguez",
      role: "Freelance Developer"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left mb-8 lg:mb-0"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Experienced Trainers
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Learn from industry experts who have built and deployed thousands of applications using modern technologies.
            </p>
          </motion.div>
          
          {/* Explore More Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:justify-end"
          >
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-2xl font-semibold transition-colors duration-200">
              Explore More
            </button>
          </motion.div>
        </div>

        {/* Trainer Cards - Horizontal Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.slice(0, 4).map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 text-center"
            >
              {/* Trainer Photo */}
              <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                <img 
                  src={`https://images.unsplash.com/photo-15${14000000 + index}?w=80&h=80&fit=crop&crop=face`}
                  alt={trainer.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Name and Role */}
              <h3 className="text-lg font-bold text-gray-900 mb-1">{trainer.name}</h3>
              <p className="text-teal-600 font-semibold mb-2">{trainer.role}</p>
              
              {/* Experience */}
              <p className="text-sm text-gray-600 mb-4">
                {trainer.role === 'Founder & CEO' && '8+ Years Experience'}
                {trainer.role === 'Product Designer' && '6+ Years Experience'}
                {trainer.role === 'Marketing Director' && '10+ Years Experience'}
                {trainer.role === 'Freelance Developer' && '12+ Years Experience'}
              </p>
              
              {/* Social Icons */}
              <div className="flex justify-center space-x-3">
                <button className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200">
                  <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </button>
                <button className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200">
                  <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}