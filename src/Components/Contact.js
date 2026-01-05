import React from 'react'
import Form from './Form'

const Contact = () => {
  return (
    <div className='bg-gradient-to-r from-white from-70% to-30% to-sky-500 py-20'>
        <div className='flex flex-col md:flex-row max-w-7xl mx-auto'>
            <div className='px-8 md:pl-0 md:pr-8 w-full md:w-1/2 flex flex-col justify-center'>
                <h2 className='text-2xl font-bold mb-2'>Hire Professional Gaurds</h2>
                <p>We are dedicated to providing professional, reliable, and trusted security solutions. With years of experience, our team of licensed and fully insured security guards ensures that your property and loved ones are always protected. We specialize in offering 24/7 security services tailored to meet the unique needs of each client, whether for commercial, residential, or personal security. Our mission is to deliver peace of mind through exceptional security services that prioritize safety and professionalism.</p>

            </div>
            <div className='mt-6 md:mt-0 px-8 md:px-4 py-4 w-full md:w-1/2 bg-white shadow-lg'>
                <h2 className='text-xl font-bold mb-2'>Request for Quote</h2>
                <Form />
            </div>
        </div>
    </div>
  )
}

export default Contact