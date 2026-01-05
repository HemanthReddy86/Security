import React from 'react'
import logo from '../assets/Logo_security.png'
import { FaChevronRight, FaEnvelope, FaPhoneAlt, FaWarehouse } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='pt-8 bg-sky-500'>
        <div className='max-w-7xl mx-auto'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-8 lg:px-0'>
                <div className='flex flex-col justify-center items-center'>
                    <img src={logo} alt='Logo' className='mb-4 w-24'/>
                    <p className='text-white mt-4'>Your Safety, Our Priority - Serving New York with Trusted Security.</p>
                </div>
                <div >
                    <h3 className='text-xl font-bold text-white'>Services</h3>
                    <ul className='flex flex-col space-y-2 lg:space-y-3 mt-4'>
                        <li className='flex items-center space-x-2 text-white'><FaChevronRight className='text-xs' /> <span>Residential Security</span></li>
                        <li className='flex items-center space-x-2 text-white'><FaChevronRight className='text-xs' /> <span>Commercial Security</span></li>
                        <li className='flex items-center space-x-2 text-white'><FaChevronRight className='text-xs' /> <span>Event Security</span></li>
                        <li className='flex items-center space-x-2 text-white'><FaChevronRight className='text-xs' /> <span>Personal Bodyguards</span></li>
                    </ul>
                </div>
                <div>
                    <h3 className='text-xl font-bold text-white'>Quick Links</h3>
                    <ul className='flex flex-col space-y-2 lg:space-y-3 mt-4'>
                        <li className='flex items-center space-x-2 text-white'><FaChevronRight className='text-xs' /> <span>Home</span></li>
                        <li className='flex items-center space-x-2 text-white'><FaChevronRight className='text-xs' /> <span>About us</span></li>
                        <li className='flex items-center space-x-2 text-white'><FaChevronRight className='text-xs' /> <span>Services</span></li>
                        <li className='flex items-center space-x-2 text-white'><FaChevronRight className='text-xs' /> <span>Contact Us</span></li>
                    </ul>
                </div>
                <div>
                    <h4 className='text-xl font-bold text-white'>Contact Us</h4>
                    <ul className='flex flex-col space-y-2 lg:space-y-3 mt-4'>
                        <li className='flex items-center space-x-2 text-white'><FaWarehouse className='text-xs' /> <span>123 Security St, New York, NY 10001</span></li>
                        <li className='flex items-center space-x-2 text-white'><FaEnvelope className='text-xs' /> <span>Email: info@security.com</span></li>
                        <li className='flex items-center space-x-2 text-white'><FaPhoneAlt className='text-xs' /> <span>Phone: (123) 456-7890</span></li>
                    </ul>
                    
                </div>
            </div>
            <div className='max-w-7xl mx-auto px-8 lg:px-0 border-t border-gray-300 mt-3 py-2'>
                <div className='mt-1 flex flex-wrap justify-center text-white gap-4'>
                    {["New York, NY",
    "Los Angeles, CA",
    "Chicago, IL",
    "Houston, TX",
    "Phoenix, AZ",
    "Philadelphia, PA",
    "San Antonio, TX",
    "San Diego, CA",
    "Dallas, TX",
    "San Jose, CA"].map((location, index) => (
                        <span key={index}>
                            {location}{index < 9 && <span className='mx-2'>|</span>}
                        </span>
                    ))}
                </div>
            </div>
            
         </div>
         <div className='bg-sky-800 text-center'>
                <div className='p-3 text-center text-white'>
                    &copy; {new Date().getFullYear()} Professional Security Services. All rights reserved.
                </div>
            </div>
    </div>
  )
}

export default Footer;