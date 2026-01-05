import React from 'react'
import AboutImg from '../assets/slider/4.png'

const Choose = () => {
  return (
    <div className='py-20 bg-gray-100'>
        <div className='max-w-7xl mx-auto'>
            <div className='flex flex-col lg:flex-row'>
                <div className='w-full lg:w-1/2'>
                    <h2 className='text-3xl font-bold px-4 lg:px-0 mb-4'>Why Choose Security <span className='text-sky-500'>Guardian ?</span></h2>
                    <p className='max-w-lg px-4 lg:px-0'>At Security Guardian, we understand that choosing the right security partner is crucial for the safety and protection of your assets, employees, and peace of mind. Here are some compelling reasons why Security Guardian stands out as the preferred choice for security services:</p>
                        <div className='px-4 lg:px-0  mt-8 mb-6'>
                            <h3 className='text-xl font-bold'>Licensed & Trained Guards</h3>
                            <p className='text-xs'>Our team of professional security guards is trained to handle a wide range of situations with professionalism and reliability, ensuring your peace of mind.</p>
                        </div>
                        <div className='px-4 lg:px-0 mt-8 mb-6'>
                            <h3 className='text-xl font-bold'>Customized Security Solutions</h3>
                            <p className='text-xs'>Our team of professional security guards is trained to handle a wide range of situations with professionalism and reliability, ensuring your peace of mind.</p>
                        </div>
                        <div className='px-4 lg:px-0 mt-8 mb-6'>
                            <h3 className='text-xl font-bold'>24/7 Monitoring & Response</h3>
                            <p className='text-xs'>Our team of professional security guards is trained to handle a wide range of situations with professionalism and reliability, ensuring your peace of mind.</p>
                        </div>
                </div>
                <div className='mt-6 lg:mt-0 px-4 lg:px-0 w-full lg:w-1/2 flex justify-center items-center'>
                    <img src={AboutImg} alt="About Image" className='object-cover rounded-full' />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Choose