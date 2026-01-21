import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { FiUser, FiLogIn, FiMessageSquare, FiBookOpen, FiUsers, FiHelpCircle, FiGlobe, FiMenu, FiX } from 'react-icons/fi'
import LanguageSwitcher from './common/LanguageSwitcher'
import logoImage from '../assets/Mann-mitra.png'

const navItems = [
  {
    path: '/chat',
    label: 'Buddy',
    icon: <FiMessageSquare />
  },
  {
    path: '/forum',
    label: 'Peer Talk',
    icon: <FiUsers />
  },
  {
    path: '/booking',
    label: 'Counsellor Talk',
    icon: <FiHelpCircle />
  },
  {
    path: '/resources',
    label: 'Resource Hub',
    icon: <FiBookOpen />
  },
  {
    path: '/about',
    label: 'About Us',
    icon: <FiGlobe />
  }
]

const Header = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const isHome = location.pathname === '/'
  const headerBgClass = 'bg-white shadow-sm border-b border-gray-100' // Consistent white header
  const textColorClass = 'text-[#1A3438]'
  const hoverBgClass = 'hover:bg-gray-50' // Consistent hover

  const isActivePath = (path) => location.pathname.startsWith(path)

  return (
    <header className={`${headerBgClass} sticky top-0 z-50 transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 flex-shrink-0 group">
            <img
              src={logoImage}
              alt="Mann-Mitra Logo"
              className="h-10 w-auto cursor-pointer group-hover:opacity-80 transition-opacity"
            />
            {/* Text Logo: Manrope */}
            <span className={`text-xl font-bold font-manrope ${textColorClass}`}>Mann-Mitra</span>
          </Link>

          {/* Navbar links - Desktop */}
          <nav className="hidden lg:flex flex-1 items-center justify-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                // Font: Inter
                className={`flex items-center space-x-1 text-base font-bold font-inter transition-colors duration-200
                  ${isActivePath(item.path)
                    ? 'text-[#1A3438]'
                    : 'text-[#1A3438] hover:text-teal-700'} 
                  `}
              >
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Right side – profile menu and Login Button */}
          <div className="flex items-center space-x-4">

            {isAuthenticated ? (
              <div className="relative">
                <button
                  className={`flex items-center space-x-2 px-3 py-2 rounded-full ${textColorClass} ${hoverBgClass}`}
                  onClick={() => setIsDropdownOpen((open) => !open)}
                  aria-label="User menu"
                  aria-expanded={isDropdownOpen}
                >
                  <FiUser className="w-6 h-6" />
                  <span className="hidden md:block font-medium font-inter">{user?.anonymousDisplayName || 'User'}</span>
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn font-inter">
                    <button
                      className="flex items-center px-4 py-2 w-full text-left text-gray-700 hover:text-[#1A3438] hover:bg-gray-50 font-medium"
                      onClick={() => {
                        setIsDropdownOpen(false)
                        navigate('/dashboard')
                      }}
                    >
                      <FiUser className="mr-2" />
                      <span>Dashboard</span>
                    </button>
                    <button
                      className="flex items-center px-4 py-2 w-full text-left text-gray-700 hover:text-[#1A3438] hover:bg-gray-50 font-medium"
                      onClick={() => {
                        setIsDropdownOpen(false)
                        logout()
                      }}
                    >
                      <FiLogIn className="mr-2" />
                      <span>{t('auth.logout')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                // Font: Bricolage Grotesque
                className="hidden md:inline-flex items-center px-8 py-2.5 bg-[#1A3438] text-white text-base font-medium font-bricolage rounded-lg hover:bg-[#132629] transition-all shadow-md hover:shadow-lg"
                onClick={() => navigate('/login')}
              >
                Log In
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen((open) => !open)}
              className={`lg:hidden p-2 rounded-lg ${textColorClass} ${hoverBgClass} transition-colors`}
            >
              {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* MOBILE NAV */}
        {isMenuOpen && (
          <nav className="lg:hidden absolute top-20 left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 flex flex-col space-y-2 z-40 animate-slideDown font-inter">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${isActivePath(item.path)
                  ? 'bg-teal-50 text-[#1A3438]'
                  : 'text-gray-600 hover:text-[#1A3438] hover:bg-gray-50'
                  }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            {!isAuthenticated && (
              <button
                className="flex items-center justify-center px-4 py-3 w-full bg-[#1A3438] text-white font-semibold font-bricolage rounded-lg hover:bg-[#132629] mt-4"
                onClick={() => {
                  setIsMenuOpen(false)
                  navigate('/login')
                }}
              >
                <FiLogIn className="mr-2" />
                <span>Log In</span>
              </button>
            )}
            <div className="px-4 py-2 mt-2 border-t border-gray-100 pt-4">
              <LanguageSwitcher />
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
