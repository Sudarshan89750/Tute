'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { EyeIcon, HeartIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'

export default function Templates() {
  const templates = [
    {
      id: 1,
      title: "E-Commerce Store",
      category: "Business",
      description: "Complete online store with product catalog, shopping cart, and payment processing",
      image: "🛍️",
      price: "Free",
      downloads: "12.5k",
      likes: 856,
      rating: 4.9,
      featured: true
    },
    {
      id: 2,
      title: "SaaS Dashboard",
      category: "Product",
      description: "Modern SaaS analytics dashboard with user management and subscription billing",
      image: "📊",
      price: "$29",
      downloads: "8.2k",
      likes: 642,
      rating: 4.8,
      featured: true
    },
    {
      id: 3,
      title: "Social Media Platform",
      category: "Social",
      description: "Full-featured social network with posts, comments, and real-time messaging",
      image: "💬",
      price: "$49",
      downloads: "6.8k",
      likes: 423,
      rating: 4.7,
      featured: false
    },
    {
      id: 4,
      title: "Learning Management",
      category: "Education",
      description: "Online course platform with video streaming, quizzes, and progress tracking",
      image: "📚",
      price: "$39",
      downloads: "5.4k",
      likes: 389,
      rating: 4.9,
      featured: false
    },
    {
      id: 5,
      title: "Real Estate Portal",
      category: "Property",
      description: "Property listing site with search, filters, and virtual tours",
      image: "🏠",
      price: "$45",
      downloads: "4.1k",
      likes: 287,
      rating: 4.6,
      featured: false
    },
    {
      id: 6,
      title: "Fitness Tracking App",
      category: "Health",
      description: "Personal fitness tracker with workout plans and nutrition tracking",
      image: "💪",
      price: "Free",
      downloads: "9.3k",
      likes: 671,
      rating: 4.8,
      featured: true
    }
  ]

  const categories = ["All", "Business", "Product", "Social", "Education", "Property", "Health"]
  const [activeCategory, setActiveCategory] = useState("All")

  return (
    <section id="templates" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-purple-800 text-sm font-medium mb-6"
          >
            🎨 Beautiful Templates
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Start with Professional Templates
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Choose from our library of professionally designed templates and customize them to match your brand. 
            Each template is fully responsive and ready for production.
          </motion.p>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.filter(template => activeCategory === "All" || template.category === activeCategory).map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative bg-white rounded-2xl shadow-sm border border-gray-200 hover:border-gray-300 overflow-hidden transition-all duration-300"
            >
              {/* Featured Badge */}
              {template.featured && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Featured
                  </span>
                </div>
              )}

              {/* Price Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                  template.price === 'Free' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-indigo-100 text-indigo-800'
                }`}>
                  {template.price}
                </span>
              </div>

              {/* Template Preview */}
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                <div className="text-6xl opacity-80">{template.image}</div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-4">
                    <button className="bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors duration-200">
                      <EyeIcon className="h-5 w-5 text-gray-700" />
                    </button>
                    <button className="bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors duration-200">
                      <HeartIcon className="h-5 w-5 text-gray-700" />
                    </button>
                    <button className="bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors duration-200">
                      <ArrowDownTrayIcon className="h-5 w-5 text-gray-700" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Template Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-indigo-600 font-medium">{template.category}</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm text-gray-600">{template.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors duration-200">
                  {template.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {template.description}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <ArrowDownTrayIcon className="h-4 w-4" />
                      <span>{template.downloads}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <HeartIcon className="h-4 w-4" />
                      <span>{template.likes}</span>
                    </div>
                  </div>
                  <button className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors duration-200">
                    Use Template
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Don't See What You're Looking For?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Create your own template from scratch using our visual builder, or request a custom template from our team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Start from Scratch
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Request Custom Template
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}