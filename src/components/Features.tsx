'use client'

import { motion } from 'framer-motion'
import { 
  PaintBrushIcon, 
  CubeIcon, 
  RocketLaunchIcon, 
  CodeBracketIcon,
  PuzzlePieceIcon,
  CloudIcon
} from '@heroicons/react/24/outline'

export default function Features() {
  const features = [
    {
      icon: PaintBrushIcon,
      title: "Visual Drag-and-Drop Builder",
      description: "Create beautiful user interfaces with our intuitive visual editor. No coding required - just point, click, and customize.",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: CubeIcon,
      title: "Pre-built Components",
      description: "Choose from hundreds of professionally designed components and templates. Customizable and ready to use.",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: RocketLaunchIcon,
      title: "One-Click Deployment",
      description: "Deploy your app to production instantly. Automatic scaling, CDN, and global availability included.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: CodeBracketIcon,
      title: "Full-Stack Development",
      description: "Build complete applications with frontend, backend, database, and API integrations all in one platform.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: PuzzlePieceIcon,
      title: "Template Marketplace",
      description: "Share your custom templates with the community or browse thousands of templates created by other users.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: CloudIcon,
      title: "Real-time Collaboration",
      description: "Work together with your team in real-time. Live editing, comments, and version control built-in.",
      gradient: "from-purple-500 to-pink-500"
    }
  ]

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 text-indigo-800 text-sm font-medium mb-6"
          >
            ✨ Powerful Features
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Everything You Need to Build Amazing Apps
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            From concept to deployment, Titenium Engine provides all the tools and features you need 
            to create professional-grade applications without writing a single line of code.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative bg-white p-8 rounded-2xl border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              
              {/* Icon */}
              <div className="relative z-10">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Hover Effect Border */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}></div>
            </motion.div>
          ))}
        </div>

        {/* Feature Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="text-3xl font-bold mb-4">
            Build Faster Than Ever Before
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of developers, entrepreneurs, and businesses who are building 
            the future with Titenium Engine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Start Building Free
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-200"
            >
              View All Features
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}