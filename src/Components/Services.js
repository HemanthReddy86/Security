import React from 'react'
import ServiceBg from '../assets/slider/Homepage/service-bg.png'
import Armed from '../assets/slider/Homepage/armed.png'
import Unarmed from '../assets/slider/Homepage/unarmed.png'
import Mobile from '../assets/slider/Homepage/patrol.png'
import { FaArrowAltCircleRight, FaArrowRight } from 'react-icons/fa'

const servicesData = [
    {
        id:1,
        title:"Armed Service",
        description:"Our armed security services provide highly trained and licensed security personnel equipped to handle a variety of security challenges. Whether you need protection for events, properties, or personal security, our armed guards are prepared to ensure your safety with professionalism and vigilance.",
        image:Armed,
        link: "Read More"
    },
    {
        id:2,
        title:"Unarmed Service",
        description:"Our unarmed security services provide highly trained and licensed security personnel equipped to handle a variety of security challenges. Whether you need protection for events, properties, or personal security, our unarmed guards are prepared to ensure your safety with professionalism and vigilance.",
        image:Unarmed,
        link: "Read More"
    },
    {
        id:3,
        title:"Mobile Service",
        description:"Our mobile security services provide highly trained and licensed security personnel equipped to handle a variety of security challenges. Whether you need protection for events, properties, or personal security, our mobile guards are prepared to ensure your safety with professionalism and vigilance.",
        image:Mobile,
        link: "Read More"
    }
]

const Services = () => {
    
  return (
    <div className='py-20 bg-cover bg-center' style={{backgroundImage: `url('${ServiceBg}')`}}>
        <div>
            <h2 className='text-3xl text-center text-white font-bold mb-4'>Our Services</h2>
            <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 px-8 lg:px-0'>
                {servicesData.map((service) => (
                    <div key={service.id} className="bg-white rounded-lg shadow-md pb-4 hover:scale-105 tranisition-transform duration-300">
                        <img src={service.image} alt={service.title} className='w-full h-72 object-cover rounded-lg mb-4' />
                        <div className='flex flex-col justify-center items-center px-8'>
                            <h3 className='text-xl font-bold mb-2'>{service.title}</h3>
                        <p className='text-sm'>{service.description}</p>
                        <a href={service.link} className='flex items-center space-x-2 mt-4 text-sky-500 font-bold hover:underline'><span>{service.link}</span> <FaArrowRight className='text-xs' /></a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Services