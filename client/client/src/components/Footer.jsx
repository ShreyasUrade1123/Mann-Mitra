import React from 'react'
import { Link } from 'react-router-dom'
import { FaVk, FaFacebookF, FaTelegramPlane, FaInstagram, FaOdnoklassniki } from 'react-icons/fa'
import logoImage from '../assets/Mann-mitra.png' // Assuming this exists, based on Header.jsx usage

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#F9E6D0] py-16 border-t border-[#F9E6D0] font-inter text-[#1A3438]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-24 mb-16">

          {/* Left Column: Branding & Description */}
          <div className="lg:w-1/3 flex flex-col items-start">
            {/* Logo */}
            <div className="flex items-center space-x-3 mb-8">
              <img src={logoImage} alt="Mann-Mitra Logo" className="h-10 w-auto" />
              <span className="text-2xl font-bold font-manrope text-[#1A3438]">Mann-Mitra</span>
            </div>

            <p className="text-[#1A3438] text-base leading-relaxed mb-8 max-w-sm">
              We provide comprehensive mental health screening
              and support services to help individuals get the care
              they need.
            </p>

            <Link to="/about" className="flex items-center text-[#1A3438] font-bold hover:opacity-80 group mb-12">
              More about us
              <span className="ml-2 w-2 h-2 bg-[#1A3438] rounded-full group-hover:bg-[#1A3438]/80"></span>
            </Link>

            {/* Social Icons & Copyright - Left Column Bottom */}
            <div className="flex flex-col md:flex-row items-end gap-24 mt-auto pt-8">

              {/* Social Icons Grid */}
              <div className="grid grid-cols-2 gap-3 w-fit">
                {/* Row 1 */}
                <a href="#" className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">
                  <FaOdnoklassniki size={24} />
                </a>
                <div className="w-12 h-12"></div> {/* Empty Space */}

                {/* Row 2 */}
                <a href="#" className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">
                  <FaVk size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">
                  <FaFacebookF size={20} />
                </a>

                {/* Row 3 */}
                <a href="#" className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">
                  <FaTelegramPlane size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity">
                  <FaInstagram size={20} />
                </a>
              </div>

              {/* Copyright Text - Next to Social Icons */}
              <div className="text-left mb-1">
                <p className="text-[#1A3438] text-sm font-medium">
                  © 2026 — Copyright
                </p>
                <p className="text-[#1A3438] text-sm">
                  All Rights reserved
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Nav, Crisis */}
          <div className="lg:w-[60%] flex flex-col h-full justify-between">

            {/* Top Container: Nav and Crisis - Aligned Right */}
            <div className="flex flex-col w-fit ml-auto h-full justify-between">

              {/* Navigation Links - Justified between start and end */}
              <div className="flex flex-wrap gap-6 text-[#1A3438] font-medium text-base mb-16 w-full">
                <Link to="/" className="hover:text-teal-700">Home</Link>
                <Link to="/screening" className="hover:text-teal-700">Screening</Link>
                <Link to="/forum" className="hover:text-teal-700">Forum</Link>
                <Link to="/resources" className="hover:text-teal-700">Resources</Link>
                <Link to="/booking" className="hover:text-teal-700">Appointment</Link>
              </div>

              {/* Crisis Emergency Section - Aligned with Nav width */}
              <div className="w-full">
                <h3 className="text-[#D32F2F] text-2xl font-bold mb-2">Crisis Emergency</h3>
                <p className="text-[#1A3438] font-bold text-lg mb-8">Immediate Help Available</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">

                  {/* Row 1 */}
                  <div>
                    <p className="font-semibold text-[#1A3438] mb-1">National Suicide Prevention Lifeline</p>
                    <a href="tel:988" className="flex items-center text-[#1A3438] font-medium underline decoration-1">
                      <span className="mr-2">📞</span> 988
                    </a>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1A3438] mb-1">Crisis Text Line</p>
                    <p className="text-[#1A3438] font-medium">
                      📳 Text HOME to <a href="sms:741741" className="underline decoration-1">741741</a>
                    </p>
                  </div>

                  {/* Row 2 */}
                  <div>
                    <p className="font-semibold text-[#1A3438] mb-1">Emergency Services</p>
                    <a href="tel:911" className="flex items-center text-[#1A3438] font-medium underline decoration-1">
                      <span className="mr-2">📞</span> 911
                    </a>
                  </div>
                  <div>
                    <p className="font-semibold text-[#1A3438] mb-1">Crisis Email Support</p>
                    <a href="mailto:crisis@mann-mitra.edu" className="flex items-center text-[#1A3438] font-medium underline decoration-1">
                      <span className="mr-2">✉️</span> crisis@mann-mitra.edu
                    </a>
                  </div>

                </div>

                <div className="mt-8">
                  <p className="text-[#1A3438] font-bold text-sm">
                    If you're having thoughts of self-harm, please reach out immediately.
                    <br />
                    You're not alone.
                  </p>
                </div>
              </div>

            </div>



          </div>
        </div>



      </div>
    </footer>
  )
}

export default Footer