import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTranslation } from 'react-i18next'
import logoImage from '../assets/Mann-mitra.png'

const Register = () => {
  const { t } = useTranslation()
  const { register, isAuthenticated, isLoading, error } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    collegeId: '',
    languagePref: 'en',
    agreeToTerms: false
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [validationErrors, setValidationErrors] = useState({})

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))

    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const errors = {}

    if (!formData.name.trim()) {
      errors.name = 'Name is required'
    } else if (formData.name.length < 2 || formData.name.length > 50) {
      errors.name = 'Name must be between 2 and 50 characters'
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
      errors.name = 'Name can only contain letters and spaces'
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid'
    }

    if (!formData.password) {
      errors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters'
    } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      errors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.collegeId.trim()) {
      errors.collegeId = 'College ID is required'
    } else if (formData.collegeId.length < 3 || formData.collegeId.length > 20) {
      errors.collegeId = 'College ID must be between 3 and 20 characters'
    } else if (!/^[a-zA-Z0-9]+$/.test(formData.collegeId)) {
      errors.collegeId = 'College ID can only contain letters and numbers'
    }

    if (!formData.agreeToTerms) {
      errors.agreeToTerms = 'You must agree to the terms and conditions'
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const { confirmPassword, agreeToTerms, ...registrationData } = formData
      const result = await register(registrationData)

      if (result.success) {
        console.log('Registration successful')
        // User will be redirected by the Navigate component
      }
    } catch (error) {
      console.error('Registration error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F5F6F7]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1A3438] mx-auto mb-4"></div>
          <p className="text-[#1A3438] font-manrope">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F6F7] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">

      <div className="max-w-2xl w-full bg-[#F9E6D0] rounded-[2.5rem] p-10 shadow-sm relative overflow-hidden">

        {/* Header Section */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6 hover:opacity-80 transition-opacity">
            <img src={logoImage} alt="Mann-Mitra" className="h-8 w-auto" />
            <span className="font-manrope font-bold text-xl text-[#1A3438]">Mann-Mitra</span>
          </Link>
          <h2 className="text-4xl font-bricolage font-bold text-[#1A3438] mb-2">
            Create Account
          </h2>
          <p className="text-[#1A3438]/70 font-manrope text-sm">
            Join our community for anonymous mental health support
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50/80 border border-red-200 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex items-center justify-center">
                <div className="text-red-500 mr-2">⚠️</div>
                <div className="text-red-700 text-sm font-manrope font-medium">{error}</div>
              </div>
            </div>
          )}

          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-bold text-[#1A3438] mb-2 font-manrope">
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-6 py-4 bg-white border-0 rounded-2xl text-[#1A3438] placeholder-gray-400 focus:ring-2 focus:ring-[#1A3438] focus:outline-none transition-all font-manrope ${validationErrors.name ? 'ring-2 ring-red-300' : ''
                }`}
              placeholder="Enter your full name"
            />
            {validationErrors.name && (
              <p className="mt-1 text-sm text-red-600 font-manrope pl-2">{validationErrors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-bold text-[#1A3438] mb-2 font-manrope">
              {t('auth.email')} *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-6 py-4 bg-white border-0 rounded-2xl text-[#1A3438] placeholder-gray-400 focus:ring-2 focus:ring-[#1A3438] focus:outline-none transition-all font-manrope ${validationErrors.email ? 'ring-2 ring-red-300' : ''
                }`}
              placeholder="Enter your email"
            />
            {validationErrors.email && (
              <p className="mt-1 text-sm text-red-600 font-manrope pl-2">{validationErrors.email}</p>
            )}
          </div>

          {/* Password Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-[#1A3438] mb-2 font-manrope">
                {t('auth.password')} *
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-6 py-4 bg-white border-0 rounded-2xl text-[#1A3438] placeholder-gray-400 focus:ring-2 focus:ring-[#1A3438] focus:outline-none transition-all font-manrope ${validationErrors.password ? 'ring-2 ring-red-300' : ''
                  }`}
                placeholder="Create a password"
              />
              {validationErrors.password && (
                <p className="mt-1 text-sm text-red-600 font-manrope pl-2">{validationErrors.password}</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-bold text-[#1A3438] mb-2 font-manrope">
                Confirm Password *
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-6 py-4 bg-white border-0 rounded-2xl text-[#1A3438] placeholder-gray-400 focus:ring-2 focus:ring-[#1A3438] focus:outline-none transition-all font-manrope ${validationErrors.confirmPassword ? 'ring-2 ring-red-300' : ''
                  }`}
                placeholder="Confirm your password"
              />
              {validationErrors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600 font-manrope pl-2">{validationErrors.confirmPassword}</p>
              )}
            </div>
          </div>

          {/* Student Roll Number */}
          <div>
            <label htmlFor="collegeId" className="block text-sm font-bold text-[#1A3438] mb-2 font-manrope">
              Student Roll Number / ID *
            </label>
            <input
              id="collegeId"
              name="collegeId"
              type="text"
              required
              value={formData.collegeId}
              onChange={handleChange}
              className={`w-full px-6 py-4 bg-white border-0 rounded-2xl text-[#1A3438] placeholder-gray-400 focus:ring-2 focus:ring-[#1A3438] focus:outline-none transition-all font-manrope ${validationErrors.collegeId ? 'ring-2 ring-red-300' : ''
                }`}
              placeholder="Enter your student roll number or ID"
            />
            {validationErrors.collegeId && (
              <p className="mt-1 text-sm text-red-600 font-manrope pl-2">{validationErrors.collegeId}</p>
            )}
            <p className="mt-2 text-xs text-[#1A3438]/60 font-manrope pl-2">
              Your identity remains anonymous - this is only for admin verification
            </p>
          </div>

          {/* Language Preference */}
          <div>
            <label htmlFor="languagePref" className="block text-sm font-bold text-[#1A3438] mb-2 font-manrope">
              Language Preference
            </label>
            <div className="relative">
              <select
                id="languagePref"
                name="languagePref"
                value={formData.languagePref}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-white border-0 rounded-2xl text-[#1A3438] focus:ring-2 focus:ring-[#1A3438] focus:outline-none transition-all font-manrope appearance-none cursor-pointer"
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="te">Telugu</option>
                <option value="ta">Tamil</option>
                <option value="bn">Bengali</option>
                <option value="mr">Marathi</option>
                <option value="gu">Gujarati</option>
                <option value="kn">Kannada</option>
                <option value="ml">Malayalam</option>
                <option value="or">Odia</option>
                <option value="pa">Punjabi</option>
                <option value="as">Assamese</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-6 text-[#1A3438]">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
              </div>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start pl-2">
            <div className="flex items-center h-5">
              <input
                id="agreeToTerms"
                name="agreeToTerms"
                type="checkbox"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className={`h-5 w-5 text-[#1A3438] focus:ring-[#1A3438] border-gray-300 rounded cursor-pointer ${validationErrors.agreeToTerms ? 'ring-2 ring-red-300' : ''
                  }`}
              />
            </div>
            <div className="ml-3 text-sm">
              <label htmlFor="agreeToTerms" className="font-manrope text-[#1A3438]">
                I agree to the{' '}
                <Link to="/terms" className="text-[#1A3438] font-bold underline hover:opacity-80">
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-[#1A3438] font-bold underline hover:opacity-80">
                  Privacy Policy
                </Link>
              </label>
              {validationErrors.agreeToTerms && (
                <p className="mt-1 text-sm text-red-600 font-manrope">{validationErrors.agreeToTerms}</p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center py-4 px-4 border border-transparent rounded-[2rem] shadow-sm text-white bg-[#1A3438] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1A3438] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-bricolage font-bold text-lg mt-6"
          >
            {isSubmitting ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Creating Account...
              </div>
            ) : (
              t('auth.signup')
            )}
          </button>
        </form>

        <div className="mt-8 text-center bg-white/30 p-4 rounded-2xl backdrop-blur-sm">
          <p className="text-[#1A3438] font-manrope text-sm">
            {t('auth.haveAccount')}{' '}
            <Link to="/login" className="font-bold border-b border-[#1A3438] hover:opacity-70 transition-opacity">
              {t('auth.login')}
            </Link>
          </p>
        </div>

        {/* Admin Registration Link */}
        <div className="mt-8 pt-6 border-t border-[#1A3438]/10 text-center">
          <p className="text-xs uppercase tracking-wider text-[#1A3438]/50 font-manrope font-bold mb-4">
            College Administration?
          </p>
          <Link
            to="/admin/signup"
            className="text-[#1A3438] hover:text-[#1A3438]/70 font-medium flex items-center justify-center space-x-2 group font-manrope text-sm"
          >
            <span className="group-hover:scale-110 transition-transform">🏛️</span>
            <span>Create Admin Account</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register