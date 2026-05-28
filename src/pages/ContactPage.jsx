import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { sendAdminNotification } from '../utils'
import {
  Phone, Mail, MapPin, Clock, Send, CheckCircle, AlertCircle,
  HardHat, MessageSquare, User, ArrowRight
} from 'lucide-react'

const ContactPage = () => {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    fullName: user?.fullNames || '',
    phoneNumber: user?.phoneNumber || '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const validateForm = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Send to admin
    await sendAdminNotification('CONTACT_FORM_SUBMISSION', {
      ...formData,
      user: user,
      timestamp: new Date().toISOString(),
    })

    setIsSubmitting(false)
    setIsSent(true)
    setFormData({ fullName: '', phoneNumber: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '0721 490 724',
      href: 'tel:0721490724',
      color: 'bg-brand-100 text-brand-600',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'miltonkoch@gmail.com',
      href: 'mailto:miltonkoch@gmail.com',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Nairobi, Kenya',
      href: '#',
      color: 'bg-emerald-100 text-emerald-600',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      value: 'Mon - Sat: 7AM - 6PM',
      href: '#',
      color: 'bg-purple-100 text-purple-600',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-brand-500 via-brand-600 to-brand-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-7xl mx-auto section-padding py-16 lg:py-24 relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 text-white text-sm font-semibold rounded-full mb-6 border border-white/20">
              <MessageSquare className="w-4 h-4" />
              Get in Touch
            </div>
            <h1 className="font-display text-4xl lg:text-6xl font-bold text-white mb-4">
              Contact Us
            </h1>
            <p className="text-brand-100 text-lg">
              Have questions about our products or need a custom quote? 
              We're here to help you build better.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto section-padding py-12 lg:py-20">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-2xl font-bold text-dark-900 mb-6">
              Contact Information
            </h2>
            {contactInfo.map((item, index) => {
              const Icon = item.icon
              return (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-dark-100/50 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-500/5 transition-all group"
                >
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-dark-400 font-medium uppercase tracking-wider">{item.title}</p>
                    <p className="font-semibold text-dark-900 group-hover:text-brand-600 transition-colors">{item.value}</p>
                  </div>
                </a>
              )
            })}

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl border border-dark-100/50 overflow-hidden mt-6">
              <div className="aspect-video bg-dark-100 relative flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-brand-400 mx-auto mb-2" />
                  <p className="text-dark-500 text-sm">Nairobi, Kenya</p>
                  <p className="text-dark-400 text-xs mt-1">-1.2921° S, 36.8219° E</p>
                </div>
                {/* Simulated map grid */}
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full" style={{
                    backgroundImage: 'linear-gradient(#999 1px, transparent 1px), linear-gradient(90deg, #999 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                  }} />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-4 h-4 bg-brand-600 rounded-full animate-pulse shadow-lg shadow-brand-500/50" />
                  <div className="w-4 h-4 bg-brand-600 rounded-full absolute top-0 left-0 animate-ping opacity-30" />
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-dark-600">
                  We deliver building materials to all counties across Kenya. 
                  Contact us for delivery to your specific location.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl shadow-brand-500/5 border border-dark-100/50 p-6 lg:p-10">
              {isSent ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-dark-900 mb-2">Message Sent!</h3>
                  <p className="text-dark-500 mb-6">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="font-display text-2xl font-bold text-dark-900 mb-2">
                      Send Us a Message
                    </h3>
                    <p className="text-dark-500">
                      Fill out the form below and we'll respond as soon as possible.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="label">Full Name *</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className={`input-field pl-12 ${errors.fullName ? 'input-field-error' : ''}`}
                          />
                        </div>
                        {errors.fullName && (
                          <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="label">Phone Number *</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                          <input
                            type="tel"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            placeholder="Your phone number"
                            className={`input-field pl-12 ${errors.phoneNumber ? 'input-field-error' : ''}`}
                          />
                        </div>
                        {errors.phoneNumber && (
                          <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.phoneNumber}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="label">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={`input-field pl-12 ${errors.email ? 'input-field-error' : ''}`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="label">Your Message *</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-dark-400" />
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us about your project, requirements, or questions..."
                          rows={5}
                          className={`input-field pl-12 resize-none ${errors.message ? 'input-field-error' : ''}`}
                        />
                      </div>
                      {errors.message && (
                        <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full py-4"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Send className="w-5 h-5" />
                          Send Message
                        </span>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white border-t border-dark-100/50">
        <div className="max-w-4xl mx-auto section-padding py-16 lg:py-20">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-dark-900 mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-dark-500">Quick answers to common questions</p>
          </div>
          <div className="space-y-4">
            {[
              {
                q: 'What areas do you deliver to?',
                a: 'We deliver to all counties across Kenya. Delivery fees vary based on distance from our Nairobi depot.',
              },
              {
                q: 'How quickly can I get my materials?',
                a: 'For Nairobi and surrounding areas, we offer same-day delivery. For other counties, delivery is typically within 1-3 business days.',
              },
              {
                q: 'Do you offer bulk discounts?',
                a: 'Yes! We offer significant volume discounts for large orders. Contact us directly for projects requiring substantial quantities.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept M-Pesa mobile payments and direct bank transfers. All payments are processed securely.',
              },
              {
                q: 'Can I request specific stone sizes or custom materials?',
                a: 'Absolutely. Use the custom description field when ordering, or contact us directly for specialized requirements.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-dark-50 rounded-xl p-6">
                <h4 className="font-semibold text-dark-900 mb-2">{faq.q}</h4>
                <p className="text-dark-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
