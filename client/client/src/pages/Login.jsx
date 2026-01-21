import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useTranslation } from 'react-i18next'
import logoImage from '../assets/Mann-mitra.png'

const Login = () => {
  const { t } = useTranslation()
  const { login, isAuthenticated, isLoading, error } = useAuth()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const result = await login(formData)
      if (result.success) {
        // Login successful, user will be redirected by the Navigate component
        console.log('Login successful')
      }
    } catch (error) {
      console.error('Login error:', error)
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

      {/* Login Card */}
      <div className="max-w-md w-full bg-[#F9E6D0] rounded-[2.5rem] p-10 shadow-sm relative overflow-hidden">

        {/* Header Section */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6 hover:opacity-80 transition-opacity">
            <img src={logoImage} alt="Mann-Mitra" className="h-8 w-auto" />
            <span className="font-manrope font-bold text-xl text-[#1A3438]">Mann-Mitra</span>
          </Link>
          <h2 className="text-4xl font-bricolage font-bold text-[#1A3438] mb-2">
            Welcome Back
          </h2>
          <p className="text-[#1A3438]/70 font-manrope text-sm">
            Please sign in to your account
          </p>
        </div>

        {/* Form Section */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50/80 border border-red-200 rounded-2xl p-4 backdrop-blur-sm">
              <div className="flex items-center justify-center">
                <div className="text-red-500 mr-2">⚠️</div>
                <div className="text-red-700 text-sm font-manrope font-medium">{error}</div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">
                {t('auth.email')}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-white border-0 rounded-2xl text-[#1A3438] placeholder-gray-400 focus:ring-2 focus:ring-[#1A3438] focus:outline-none transition-all font-manrope"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="sr-only">
                {t('auth.password')}
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-white border-0 rounded-2xl text-[#1A3438] placeholder-gray-400 focus:ring-2 focus:ring-[#1A3438] focus:outline-none transition-all font-manrope"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-[#1A3438] focus:ring-[#1A3438] border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-[#1A3438]/80 font-manrope">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <Link to="/forgot-password" className="text-[#1A3438] hover:text-[#1A3438]/70 font-bold font-manrope">
                Forgot password?
              </Link>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center py-4 px-4 border border-transparent rounded-[2rem] shadow-sm text-white bg-[#1A3438] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1A3438] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-bricolage font-bold text-lg mt-4"
          >
            {isSubmitting ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Signing in...
              </div>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="mt-8 text-center bg-white/30 p-4 rounded-2xl backdrop-blur-sm">
          <p className="text-[#1A3438] font-manrope text-sm">
            {t('auth.noAccount')}{' '}
            <Link to="/register" className="font-bold border-b border-[#1A3438] hover:opacity-70 transition-opacity">
              Create an account
            </Link>
          </p>
        </div>

        {/* Staff Access Links */}
        <div className="mt-8 pt-6 border-t border-[#1A3438]/10">
          <p className="text-center text-xs uppercase tracking-wider text-[#1A3438]/50 font-manrope font-bold mb-4">
            Staff Access
          </p>
          <div className="flex justify-center space-x-6 font-manrope text-sm">
            <Link
              to="/admin/login"
              className="text-[#1A3438] hover:text-[#1A3438]/70 font-medium flex items-center group"
            >
              <span className="mr-2 group-hover:scale-110 transition-transform">🔒</span>
              <span>Admin</span>
            </Link>
            <Link
              to="/counsellor/login"
              className="text-[#1A3438] hover:text-[#1A3438]/70 font-medium flex items-center group"
            >
              <span className="mr-2 group-hover:scale-110 transition-transform">🧑‍⚕️</span>
              <span>Counsellor</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Login