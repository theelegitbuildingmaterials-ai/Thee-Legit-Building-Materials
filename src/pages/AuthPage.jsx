import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { HardHat, User, Phone, MapPin, Lock, Eye, EyeOff, ArrowRight, CheckCircle, AlertCircle, Building2 } from 'lucide-react'
import { validatePhone } from '../utils'

const AuthPage = () => {
  const navigate = useNavigate()
  const { login, isAuthenticated } = useAuth()
  const [isLogin, setIsLogin] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    fullNames: '',
    phoneNumber: '',
    address: '',
    password: '',
    confirmPassword: '',
  })

  // Redirect if already authenticated
  if (isAuthenticated) {
    navigate('/', { replace: true })
    return null
  }

  const validateForm = () => {
    const newErrors = {}

    if (!isLogin) {
      if (!formData.fullNames.trim()) {
        newErrors.fullNames = 'Full names are required'
      } else if (formData.fullNames.trim().length < 3) {
        newErrors.fullNames = 'Names must be at least 3 characters'
      }
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required'
    } else if (!validatePhone(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Please enter a valid phone number'
    }

    if (!isLogin) {
      if (!formData.address.trim()) {
        newErrors.address = 'Address is required'
      } else if (formData.address.trim().length < 5) {
        newErrors.address = 'Please enter a complete address'
      }
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))

    const success = login({
      fullNames: formData.fullNames,
      phoneNumber: formData.phoneNumber,
      address: formData.address,
    })

    if (success) {
      navigate('/', { replace: true })
    }
    setIsSubmitting(false)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-orange-50 to-brand-100 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="w-full max-w-lg relative z-10">
        {/* Logo Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 gradient-orange rounded-2xl shadow-xl shadow-brand-500/20 mb-4">
            <HardHat className="w-10 h-10 text-white" />
          </div>
          <h1 className="font-display text-3xl lg:text-4xl font-bold text-dark-900 mb-2">
            Thee Legit
          </h1>
          <p className="text-brand-600 font-semibold tracking-wider uppercase text-sm mb-1">
            Building Materials
          </p>
          <p className="text-dark-500 text-sm">
            Your Trusted Building Materials Supplier
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl shadow-2xl shadow-brand-500/10 border border-brand-100 overflow-hidden animate-slide-up">
          {/* Toggle Tabs */}
          <div className="flex border-b border-dark-100/50">
            <button
              onClick={() => { setIsLogin(false); setErrors({}) }}
              className={`flex-1 py-4 text-sm font-semibold transition-all relative ${
                !isLogin ? 'text-brand-600' : 'text-dark-400 hover:text-dark-600'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <User className="w-4 h-4" />
                Register
              </span>
              {!isLogin && (
                <div className="absolute bottom-0 left-4 right-4 h-0.5 gradient-orange rounded-full" />
              )}
            </button>
            <button
              onClick={() => { setIsLogin(true); setErrors({}) }}
              className={`flex-1 py-4 text-sm font-semibold transition-all relative ${
                isLogin ? 'text-brand-600' : 'text-dark-400 hover:text-dark-600'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Building2 className="w-4 h-4" />
                Sign In
              </span>
              {isLogin && (
                <div className="absolute bottom-0 left-4 right-4 h-0.5 gradient-orange rounded-full" />
              )}
            </button>
          </div>

          {/* Form */}
          <div className="p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div className="animate-fade-in">
                  <label className="label">Full Names *</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                    <input
                      type="text"
                      name="fullNames"
                      value={formData.fullNames}
                      onChange={handleChange}
                      placeholder="Enter your full names"
                      className={`input-field pl-12 ${errors.fullNames ? 'input-field-error' : ''}`}
                    />
                  </div>
                  {errors.fullNames && (
                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.fullNames}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="label">Phone Number *</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="e.g., 0721490724"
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

              {!isLogin && (
                <div className="animate-fade-in">
                  <label className="label">Address *</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 w-5 h-5 text-dark-400" />
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your delivery address"
                      rows={3}
                      className={`input-field pl-12 resize-none ${errors.address ? 'input-field-error' : ''}`}
                    />
                  </div>
                  {errors.address && (
                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.address}
                    </p>
                  )}
                </div>
              )}

              <div>
                <label className="label">Password *</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={`input-field pl-12 pr-12 ${errors.password ? 'input-field-error' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.password}
                  </p>
                )}
              </div>

              {!isLogin && (
                <div className="animate-fade-in">
                  <label className="label">Confirm Password *</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      className={`input-field pl-12 ${errors.confirmPassword ? 'input-field-error' : ''}`}
                    />
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full text-base py-4"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {isLogin ? 'Signing in...' : 'Creating account...'}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    {isLogin ? 'Sign In' : 'Create Account'}
                    <ArrowRight className="w-5 h-5" />
                  </span>
                )}
              </button>
            </form>

            {/* Info Box */}
            <div className="mt-6 p-4 bg-brand-50 rounded-xl border border-brand-100">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-600 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-brand-800 mb-1">
                    Why Register?
                  </p>
                  <ul className="text-xs text-brand-700 space-y-1">
                    <li>• Track your orders in real-time</li>
                    <li>• Save delivery locations for faster checkout</li>
                    <li>• Get exclusive deals and notifications</li>
                    <li>• Share live GPS location for deliveries</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <p className="text-center text-dark-400 text-xs mt-6">
          By registering, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  )
}

export default AuthPage
