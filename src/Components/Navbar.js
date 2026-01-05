import React, { useState } from 'react'
import logo from '../assets/Logo_security.png'
import { FaAlignJustify, FaChevronDown, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);
  const [isLocationsOpen, setIsLocationsOpen] = useState(false);
  return (
    <div className='bg-white border-b border-b-gray-300'>
      <div className='flex justify-between max-w-7xl mx-auto items-center p-4 lg:px-0'>
        <div>
          <div>
            <img src={logo} alt="Logo" className='w-12 lg:w-20' />
          </div>
        </div>
        <div className='flex flex-col'>
          <div className='flex flex-col lg:flex-row justify-end py-1'>
            <div className='flex space-x-2 items-center'>
              <FaEnvelope className='text-sky-500' /> <span>info@security.com</span>
            </div>
            <div className='flex space-x-2 items-center ml-8'>
              <FaPhoneAlt className='text-sky-500' /> <span>+91-9177598521</span>
            </div>
          </div>
          <div className='hidden lg:flex items-center space-x-4 border-t border-t-gray-300 py-2'>
            <a href="#" className='flex items-center space-x-1 font-medium px-4'>Home</a>
            <div className='group'>
              <a href="#" className='flex items-center space-x-1 font-medium px-4'>
                <span>Services</span>
                <FaChevronDown className='text-xs' />
              </a>
              <div className='z-10 absolute hidden group-hover:block bg-white rounded-md w-44 shadow-lg mt-2'>
                <a href="#" className='block px-4 py-2 hover:bg-sky-500 hover:text-white'>Armed Service</a>
                <a href="#" className='block px-4 py-2 hover:bg-sky-500 hover:text-white'>Unarmed Service</a>
                <a href="#" className='block px-4 py-2 hover:bg-sky-500 hover:text-white'>Mobile Portal</a>
              </div>
            </div>
            <div className='group'>
              <a href="#" className='flex items-center space-x-1 font-medium px-4'>
                <span>Industries</span>
                <FaChevronDown className='text-xs' />
              </a>
              <div className='z-10 absolute hidden group-hover:block bg-white rounded-md w-44 shadow-lg mt-2'>
                <a href="#" className='block px-4 py-2 hover:bg-sky-500 hover:text-white'>Apartments</a>
                <a href="#" className='block px-4 py-2 hover:bg-sky-500 hover:text-white'>Factory</a>
                <a href="#" className='block px-4 py-2 hover:bg-sky-500 hover:text-white'>Warehouse</a>
              </div>
            </div>
            <div className='group'>
              <a href="#" className='flex items-center space-x-1  font-medium px-4'>
                <span>Locations</span>
                <FaChevronDown className='text-xs' />
              </a>
              <div className='z-10 absolute hidden group-hover:block bg-white rounded-md w-44 shadow-lg mt-2'>
                <a href="#" className='block px-4 py-2 hover:bg-sky-500 hover:text-white'>New York</a>
                <a href="#" className='block px-4 py-2 hover:bg-sky-500 hover:text-white'>Albany</a>
                <a href="#" className='block px-4 py-2 hover:bg-sky-500 hover:text-white'>Brox</a>
              </div>
            </div>
            <a href="#" className='flex items-center space-x-1 font-medium px-4'>Careers</a>
            <a href="#" className='flex items-center space-x-1 font-medium px-4'>Contact</a>
            <a href="#" className='flex items-center space-x-1 font-medium px-4'>About</a>

          </div>

        </div>
        <div>
          <button className='hidden lg:block px-5 py-2 bg-sky-500 text-white px-5 py-2 rounded-full hover:bg-sky-700 cursor-pointer'>Request for Quote</button>
          <button className='lg:hidden' onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <span className='font-bold text-xl'>X</span> : <FaAlignJustify />}</button>
        </div>
      </div>
      {mobileMenu && (
      <div className={`${mobileMenu ? 'block' : 'hidden'} lg:hidden`}>
          <div className='py-3 flex flex-col items-center space-y-2 max-h-[80vh] pl-4 overflow-y-auto'>
            <a href="#" className='block px-4 py-2'>Home</a>
            <a href="#" className='block px-4 py-2'>
              <button onClick={() => setIsServicesOpen(!isServicesOpen)} className='flex items-center'>
                <span>Services</span>
                <FaChevronDown className={`text-xs transform transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
              {isServicesOpen && (
                <div className='mt-2 rounded-md'>
                  <a href="#" className='block px-4 py-2'>Armed Service</a>
                  <a href="#" className='block px-4 py-2'>Unarmed Service</a>
                  <a href="#" className='block px-4 py-2'>Mobile Portal</a>
                </div>
              )}
            </a>
            <a href="#" className='block px-4 py-2'>
              <button onClick={() => setIsIndustriesOpen(!isIndustriesOpen)} className='flex items-center'>
                <span>Industries</span>
                <FaChevronDown className={`text-xs transform transition-transform ${isIndustriesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isIndustriesOpen && (
                <div className='mt-2 rounded-md'>
                  <a href="#" className='block px-4 py-2'>Apartments</a>
                  <a href="#" className='block px-4 py-2'>Factory</a>
                  <a href="#" className='block px-4 py-2'>Warehouse</a>
                </div>
              )}
            </a>
            <a href="#" className='block px-4 py-2'>
              <button onClick={() => setIsLocationsOpen(!isLocationsOpen)} className='flex items-center'>
                <span>Locations</span>
                <FaChevronDown className={`text-xs transform transition-transform ${isLocationsOpen ? 'rotate-180' : ''}`} />
              </button>
              {isLocationsOpen && (
                <div className='mt-2 rounded-md'>
                  <a href="#" className='block px-4 py-2'>New York</a>
                  <a href="#" className='block px-4 py-2'>Albany</a>
                  <a href="#" className='block px-4 py-2'>Brox</a>
                </div>
              )}
            </a>
            <a href="#" className='block px-4 py-2'>Careers</a>
            <a href="#" className='block px-4 py-2'>Contact</a>
            <a href="#" className='block px-4 py-2'>About</a>
          </div>

        </div>
      )}
    </div>
  )
}

export default Navbar