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
    <section id="templates" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Our Popular Courses
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Master full-stack development with our comprehensive courses designed for builders and creators.
          </motion.p>
        </div>

        {/* Course Grid - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Display only 3 main courses in different colors */}
          {templates.slice(0, 3).map((template, index) => {
            const colors = [
              'bg-gradient-to-br from-green-400 to-green-500', // Mint Green for UI/UX Design
              'bg-gradient-to-br from-orange-400 to-orange-500', // Orange for Python
              'bg-gradient-to-br from-purple-400 to-purple-500'  // Purple for Chat GPT
            ];
            
            return (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`${colors[index]} rounded-3xl p-8 text-white relative overflow-hidden group hover:scale-105 transition-transform duration-300`}
              >
                {/* Course Icon */}
                <div className="text-6xl mb-6 flex justify-center">
                  {template.image}
                </div>
                
                {/* Course Title */}
                <h3 className="text-2xl font-bold mb-2 text-center">
                  {index === 0 ? 'UI/UX Design' : index === 1 ? 'Python' : 'Chat GPT'}
                </h3>
                
                {/* Star Rating */}
                <div className="flex justify-center items-center space-x-1 mb-4">
                  <span className="text-yellow-200">★</span>
                  <span className="text-white font-semibold">4.50</span>
                </div>
                
                {/* Price */}
                <div className="text-center mb-6">
                  <span className="text-3xl font-bold">$36.00</span>
                </div>
                
                {/* Enroll Button */}
                <div className="flex justify-center">
                  <button className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200">
                    Enroll
                  </button>
                </div>
                
                {/* Floating elements */}
                <div className="absolute top-4 right-4 opacity-20">
                  <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  )
}