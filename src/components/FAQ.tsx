'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "What exactly is Titenium Engine?",
      answer: "Titenium Engine is a visual no-code platform that allows you to build full-stack applications using drag-and-drop interfaces. You can create web applications, mobile apps, and SaaS products without writing any code, while still having the option to export clean, production-ready React/Next.js code when needed."
    },
    {
      question: "Do I need any coding experience to use Titenium Engine?",
      answer: "Not at all! Titenium Engine is designed for both non-technical creators and developers. If you can use a web browser, you can build applications with our platform. However, if you're a developer, you'll appreciate the advanced features and code export capabilities."
    },
    {
      question: "What types of applications can I build?",
      answer: "You can build virtually any type of application including SaaS platforms, e-commerce websites, social networks, dashboards, CRM systems, learning management systems, booking platforms, and more. Our template library covers most common use cases to get you started quickly."
    },
    {
      question: "How does the visual builder work?",
      answer: "Our visual builder provides a drag-and-drop interface where you can add components, customize designs, and build your application's structure. You can click on any element to edit its properties, styles, and behavior. Changes are reflected in real-time, and you can preview your app across different devices."
    },
    {
      question: "Can I export my code?",
      answer: "Yes! You can export clean, production-ready React/Next.js code anytime. This gives you the flexibility to take your project beyond our platform if needed, while still benefiting from the rapid development process our visual builder provides."
    },
    {
      question: "What's included in the template marketplace?",
      answer: "Our marketplace features thousands of pre-built templates created by our community and team. These include complete applications like e-commerce stores, SaaS dashboards, social platforms, and more. You can customize any template to match your brand and requirements."
    },
    {
      question: "How does pricing work?",
      answer: "We offer a free plan to get started, plus Pro and Enterprise plans for more advanced needs. You can upgrade, downgrade, or cancel anytime. All plans include core features, and we offer a 30-day money-back guarantee on paid plans."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use enterprise-grade security measures including end-to-end encryption, secure data centers, and regular security audits. Your intellectual property is protected, and we never access your projects without your explicit permission."
    },
    {
      question: "Can I collaborate with my team?",
      answer: "Yes! The Pro plan includes team collaboration features like real-time editing, comments, version control, and team management. Multiple team members can work on the same project simultaneously."
    },
    {
      question: "What kind of support do you provide?",
      answer: "We offer comprehensive support including documentation, video tutorials, community forums, email support, and live chat. Pro users get priority support, and Enterprise customers get dedicated account management."
    },
    {
      question: "Can I use my own domain?",
      answer: "Yes, you can connect custom domains to your applications. Pro and Enterprise plans include this feature, allowing you to publish your apps on your own branded domain."
    },
    {
      question: "How do I deploy my application?",
      answer: "Deployment is as simple as clicking a button. We handle the infrastructure, scaling, and hosting automatically. Your app gets a global CDN, automatic SSL certificates, and enterprise-level uptime."
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6"
          >
            ❓ Frequently Asked Questions
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Got Questions? We've Got Answers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600"
          >
            Everything you need to know about Titenium Engine and building applications visually.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUpIcon className="h-5 w-5 text-indigo-600" />
                  ) : (
                    <ChevronDownIcon className="h-5 w-5 text-gray-400" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-6"
                >
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Still have questions section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our support team is here to help you succeed. Get in touch and we'll answer any questions you have about building with Titenium Engine.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Contact Support
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Schedule a Demo
            </motion.button>
          </div>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
        >
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Documentation</h4>
            <p className="text-gray-600 text-sm">Comprehensive guides and tutorials to get you started</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2v-6a2 2 0 012-2h8z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Community</h4>
            <p className="text-gray-600 text-sm">Join thousands of builders in our Discord community</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Video Tutorials</h4>
            <p className="text-gray-600 text-sm">Watch step-by-step video guides for building your first app</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}