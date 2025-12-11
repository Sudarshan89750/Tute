'use client'

import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/24/solid'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Martinez",
      role: "Founder & CEO",
      company: "TechStart Inc.",
      avatar: "👩‍💼",
      content: "Titenium Engine transformed how we build apps. What used to take our team 6 months now takes 2 weeks. The visual builder is incredibly intuitive and powerful.",
      rating: 5,
      project: "SaaS Platform",
      timeToBuild: "2 weeks"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Designer",
      company: "DesignFlow",
      avatar: "👨‍🎨",
      content: "As a designer, I finally have the tools to bring my ideas to life without relying on developers. The template marketplace is a game-changer for consistency.",
      rating: 5,
      project: "Mobile App",
      timeToBuild: "1 week"
    },
    {
      id: 3,
      name: "Emily Johnson",
      role: "Marketing Director",
      company: "GrowthLabs",
      avatar: "👩‍💻",
      content: "The ROI has been incredible. We've launched 5 client projects this quarter using Titenium Engine, and our revenue has tripled. Highly recommended!",
      rating: 5,
      project: "E-commerce Site",
      timeToBuild: "3 days"
    },
    {
      id: 4,
      name: "David Rodriguez",
      role: "Freelance Developer",
      company: "Independent",
      avatar: "👨‍💼",
      content: "I was skeptical about no-code tools, but Titenium Engine proved me wrong. The code export feature means I can hand off clean, maintainable code.",
      rating: 5,
      project: "Web Application",
      timeToBuild: "5 days"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      role: "Startup Founder",
      company: "InnovateLab",
      avatar: "👩‍🔬",
      content: "Being non-technical, I thought building an app was impossible. Titenium Engine proved me wrong. I now have a fully functional platform with real users.",
      rating: 5,
      project: "Platform MVP",
      timeToBuild: "1 month"
    },
    {
      id: 6,
      name: "James Wilson",
      role: "CTO",
      company: "ScaleUp Solutions",
      avatar: "👨‍💻",
      content: "We use Titenium Engine for rapid prototyping and internal tools. It speeds up our development cycle by 10x while maintaining enterprise-grade quality.",
      rating: 5,
      project: "Internal Dashboard",
      timeToBuild: "1 week"
    }
  ]

  const companies = [
    { name: "TechStart", logo: "🚀" },
    { name: "DesignFlow", logo: "🎨" },
    { name: "GrowthLabs", logo: "📈" },
    { name: "InnovateLab", logo: "🔬" },
    { name: "ScaleUp", logo: "⚡" },
    { name: "CloudForge", logo: "☁️" }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium mb-6"
          >
            ⭐ Customer Success Stories
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Loved by Thousands of Creators
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            See how entrepreneurs, developers, and businesses are building amazing applications 
            with Titenium Engine and achieving incredible results.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <span className="text-4xl text-indigo-200">"</span>
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-indigo-600">{testimonial.company}</p>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-sm">
                  <div>
                    <span className="text-gray-500">Project:</span>
                    <span className="font-medium text-gray-900 ml-1">{testimonial.project}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Built in:</span>
                    <span className="font-medium text-green-600 ml-1">{testimonial.timeToBuild}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gray-600 mb-8">Trusted by teams at</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
              >
                <span className="text-2xl">{company.logo}</span>
                <span className="font-medium">{company.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Success Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-200"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Real Results from Real Users
            </h3>
            <p className="text-gray-600">
              Join the thousands of creators who have transformed their ideas into reality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">98%</div>
              <div className="text-gray-600">Customer Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">50,000+</div>
              <div className="text-gray-600">Apps Created</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">10x</div>
              <div className="text-gray-600">Faster Development</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">85%</div>
              <div className="text-gray-600">Cost Reduction</div>
            </div>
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
            Ready to Join These Success Stories?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Start building your own success story today. No credit card required, 
            no setup fees, and you can upgrade anytime.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Start Your Success Story
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}