'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  PlayIcon, 
  PauseIcon,
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
  ViewfinderCircleIcon,
  CodeBracketIcon
} from '@heroicons/react/24/outline'

export default function BuilderDemo() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeDemo, setActiveDemo] = useState('drag-drop')

  const demoSteps = [
    {
      id: 'drag-drop',
      title: 'Drag & Drop',
      description: 'Simply drag components onto your canvas',
      icon: ViewfinderCircleIcon,
      step: 1
    },
    {
      id: 'customize',
      title: 'Customize',
      description: 'Customize colors, fonts, and layouts visually',
      icon: ComputerDesktopIcon,
      step: 2
    },
    {
      id: 'deploy',
      title: 'Deploy',
      description: 'One-click deployment to production',
      icon: CodeBracketIcon,
      step: 3
    }
  ]

  const toggleDemo = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6"
          >
            🎬 See It In Action
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Build Apps in Minutes, Not Months
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Watch how easy it is to create a full-stack application with our visual builder. 
            No coding required - just your creativity.
          </motion.p>
        </div>

        {/* Demo Steps */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16">
          {demoSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex items-center mb-8 lg:mb-0"
            >
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                  activeDemo === step.id ? 'bg-indigo-600' : 'bg-gray-300'
                }`}>
                  {step.step}
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
              {index < demoSteps.length - 1 && (
                <div className="hidden lg:block w-16 h-0.5 bg-gray-300 ml-8 mr-8"></div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Interactive Demo */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gray-900 rounded-2xl p-8 relative overflow-hidden"
        >
          {/* Demo Controls */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleDemo}
                className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                {isPlaying ? (
                  <PauseIcon className="h-5 w-5" />
                ) : (
                  <PlayIcon className="h-5 w-5" />
                )}
                <span>{isPlaying ? 'Pause' : 'Play'} Demo</span>
              </button>
              <h3 className="text-white text-lg font-semibold">Visual App Builder</h3>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setActiveDemo('drag-drop')}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  activeDemo === 'drag-drop' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <ViewfinderCircleIcon className="h-5 w-5" />
              </button>
              <button
                onClick={() => setActiveDemo('customize')}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  activeDemo === 'customize' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <ComputerDesktopIcon className="h-5 w-5" />
              </button>
              <button
                onClick={() => setActiveDemo('deploy')}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  activeDemo === 'deploy' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <CodeBracketIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Demo Interface */}
          <div className="bg-white rounded-xl p-6 min-h-96 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center">
              <motion.div
                key={activeDemo}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                {activeDemo === 'drag-drop' && (
                  <div>
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                      <ViewfinderCircleIcon className="h-12 w-12 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Drag Components</h4>
                    <p className="text-gray-600">Drag buttons, forms, and layouts onto your canvas</p>
                  </div>
                )}
                
                {activeDemo === 'customize' && (
                  <div>
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                      <ComputerDesktopIcon className="h-12 w-12 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Customize Visually</h4>
                    <p className="text-gray-600">Change colors, fonts, and layouts with point-and-click simplicity</p>
                  </div>
                )}
                
                {activeDemo === 'deploy' && (
                  <div>
                    <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <CodeBracketIcon className="h-12 w-12 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Deploy Instantly</h4>
                    <p className="text-gray-600">One-click deployment with automatic scaling and CDN</p>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Demo Progress Indicator */}
            <div className="absolute bottom-4 left-6 right-6">
              <div className="bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-indigo-600 h-2 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: isPlaying ? '100%' : '0%' }}
                  transition={{ duration: 3, ease: 'linear' }}
                />
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-4 right-4 w-2 h-2 bg-red-400 rounded-full"></div>
          <div className="absolute top-4 right-8 w-2 h-2 bg-yellow-400 rounded-full"></div>
          <div className="absolute top-4 right-12 w-2 h-2 bg-green-400 rounded-full"></div>
        </motion.div>

        {/* Demo Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <DevicePhoneMobileIcon className="h-8 w-8 text-blue-600" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Mobile Responsive</h4>
            <p className="text-gray-600">All components automatically adapt to mobile devices</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <CodeBracketIcon className="h-8 w-8 text-green-600" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Export Code</h4>
            <p className="text-gray-600">Export clean, production-ready React code anytime</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
              <ComputerDesktopIcon className="h-8 w-8 text-purple-600" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Real-time Preview</h4>
            <p className="text-gray-600">See changes instantly as you build your application</p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Build Your First App?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are building the future with our visual app builder.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Start Building for Free
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}