import React from 'react'

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 transition-all">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          <div>
            <img src="/src/assets/logo.png" alt="RoofingLogo" className="w-16 h-16 sm:w-40 sm:h-20" />
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#home" className="text-white hover:text-gray-300">Home</a>
            <a href="#services" className="text-white hover:text-gray-300">Services</a>
            <a href="#about" className="text-white hover:text-gray-300">About</a>
            <a href="#contact" className="text-white hover:text-gray-300">Contact</a>
          </div>
          <div>
            <button className="bg-white hover:bg-blue-700 text-black font-semibold py-4 px-8 rounded-full">
              Free Booking
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
