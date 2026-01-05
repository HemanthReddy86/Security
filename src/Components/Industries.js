import React from 'react'

import RetailImage from '../assets/slider/Homepage/retail.png'
import Construction from '../assets/slider/Homepage/constr.png'
import Warehouse from '../assets/slider/Homepage/warehouse.png'
import Security from '../assets/slider/Homepage/security.png'
import AutoImage from '../assets/slider/Homepage/cars.png'
import HotelImage from '../assets/slider/Homepage/hotel.png'
import { FaArrowAltCircleRight, FaArrowRight } from 'react-icons/fa'

const IndustriesData = [
    {
        id:1,
        title:"Retail Security",
        description:"We provide professional security services for retail stores, preventing theft and ensuring a safe shopping experience.",
        image:RetailImage,
        link: "Read More"
    },
    {
        id:2,
        title:"Construction Site Security",
        description:"Our guards protect construction sites from theft, vandalism, and unauthorized access, ensuring safety around the clock.",
        image:Construction,
        link: "Read More"
    },
    {
        id:3,
        title:"Warehouse Security",
        description:"We safeguard warehouses and distribution centers, keeping valuable inventory secure with 24/7 protection.",
        image:Warehouse,
        link: "Read More"
    },
    {
        id:4,
        title:"Parking Lot Security",
        description:"Our parking security solutions prevent unauthorized access, theft, and ensure safe vehicle management.",
        image:Security,
        link: "Read More"
    },
    {
        id:5,
        title:"Auto Dealership Security",
        description:"Our security services protect auto dealerships from theft, vandalism, and unauthorized access, ensuring peace of mind.",
        image:AutoImage,
        link: "Read More"
    },
    {
        id:6,
        title:"Hotel Security",
        description:"We provide professional hotel security to safeguard guests, staff, and property while maintaining a welcoming atmosphere.",
        image:HotelImage,
        link: "Read More"
    }
]

const Industries = () => {
    
  return (
    <div className='' >
        <div>
            <h2 className='text-3xl text-center text-white font-bold mb-4'>Our Services</h2>
            <div className='max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 px-8 lg:px-0'>
                {IndustriesData.map((industrie) => (
                    <div key={industrie.id} className="bg-white rounded-lg shadow-md pb-4 hover:scale-105 tranisition-transform duration-300">
                        <img src={industrie.image} alt={industrie.title} className='w-full h-72 object-cover rounded-lg mb-4' />
                        <div className='flex flex-col justify-center items-center px-8'>
                            <h3 className='text-xl font-bold mb-2'>{industrie.title}</h3>
                        <p className='text-sm'>{industrie.description}</p>
                        <a href={industrie.link} className='flex items-center space-x-2 mt-4 text-sky-500 font-bold hover:underline'><span>{industrie.link}</span> <FaArrowRight className='text-xs' /></a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Industries