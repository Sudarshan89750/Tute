'use client'

import { motion } from 'framer-motion'
import { 
  CurrencyDollarIcon, 
  StarIcon, 
  UserGroupIcon,
  ShoppingCartIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline'

export default function Marketplace() {
  const stats = [
    {
      icon: UserGroupIcon,
      value: "10,000+",
      label: "Active Creators",
      description: "Developers building and sharing templates"
    },
    {
      icon: ShoppingCartIcon,
      value: "250,000+",
      label: "Templates Sold",
      description: "Marketplace transactions completed"
    },
    {
      icon: CurrencyDollarIcon,
      value: "$2M+",
      label: "Creator Earnings",
      description: "Total revenue shared with template creators"
    },
    {
      icon: StarIcon,
      value: "4.8/5",
      label: "Average Rating",
      description: "Template quality and user satisfaction"
    }
  ]

  const topCreators = [
    {
      name: "Sarah Chen",
      avatar: "👩‍💻",
      templates: 47,
      earnings: "$45,230",
      rating: 4.9,
      category: "Business & SaaS"
    },
    {
      name: "Marcus Rodriguez",
      avatar: "👨‍🎨",
      templates: 32,
      earnings: "$32,150",
      rating: 4.8,
      category: "E-commerce & Retail"
    },
    {
      name: "Emily Johnson",
      avatar: "👩‍🔬",
      templates: 28,
      earnings: "$28,940",
      rating: 4.9,
      category: "Healthcare & Fitness"
    },
    {
      name: "David Kim",
      avatar: "👨‍💼",
      templates: 35,
      earnings: "$26,780",
      rating: 4.7,
      category: "Education & Learning"
    }
  ]

  const benefits = [
    {
      icon: CurrencyDollarIcon,
      title: "Earn Real Money",
      description: "Monetize your templates and earn up to 70% commission on every sale"
    },
    {
      icon: UserGroupIcon,
      title: "Global Reach",
      description: "Reach thousands of users worldwide through our marketplace"
    },
    {
      icon: ArrowTrendingUpIcon,
      title: "Analytics Dashboard",
      description: "Track your sales, downloads, and revenue with detailed analytics"
    },
    {
      icon: StarIcon,
      title: "Quality Assurance",
      description: "Get featured and promoted based on template quality and user ratings"
    }
  ]

  return (
    <section id="marketplace" className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-purple-800 text-sm font-medium mb-6"
          >
            💰 Template Marketplace
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Turn Your Ideas Into Income
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Join thousands of creators earning money by sharing their custom templates. 
            Build once, sell forever, and grow your passive income stream.
          </motion.p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 mb-4">
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-gray-700 mb-2">{stat.label}</div>
              <div className="text-xs text-gray-500">{stat.description}</div>
            </motion.div>
          ))}
        </div>

        {/* Top Creators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Top Earning Creators</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topCreators.map((creator, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-center">
                  <div className="text-4xl mb-3">{creator.avatar}</div>
                  <h4 className="font-semibold text-gray-900 mb-1">{creator.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{creator.category}</p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Templates:</span>
                      <span className="font-medium">{creator.templates}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Earnings:</span>
                      <span className="font-medium text-green-600">{creator.earnings}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rating:</span>
                      <div className="flex items-center">
                        <span className="text-yellow-400 mr-1">★</span>
                        <span className="font-medium">{creator.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Benefits */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Why Sell on Our Marketplace?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl p-8 md:p-12 text-center text-white"
        >
          <h3 className="text-3xl font-bold mb-4">
            Ready to Start Earning?
          </h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join our marketplace today and start monetizing your creative ideas. 
            It's free to get started and you keep 70% of every sale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Become a Seller
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-all duration-200"
            >
              Browse Templates
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}