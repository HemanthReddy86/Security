import React from 'react'
import AreaBg from '../assets/slider/Homepage/area.png'
import { FaLocationArrow } from "react-icons/fa";

const cities = [
    "New York, NY",
    "Los Angeles, CA",
    "Chicago, IL",
    "Houston, TX",
    "Phoenix, AZ",
    "Philadelphia, PA",
    "San Antonio, TX",
    "San Diego, CA",
    "Dallas, TX",
    "San Jose, CA"
]

const Area = () => {
  return (
    <div className='py-20 bg-cover bg-center' style={{backgroundImage: `url('${AreaBg}')`}}>
            <div>
                <h2 className='text-3xl font-bold mb-4 text-center text-white'>
                    Locations
                </h2>
                <p className='text-center text-white'>We provide security services across various locations, ensuring comprehensive coverage for all your needs.</p>
            </div>
            <div className='max-w-7xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 px-8 lg:px-0'>
                {cities.map((city, index) => (
                    <div key={index} className='bg-white/30 flex items-center rounded-lg shadow-md p-6 text-center'>
                        <FaLocationArrow className='text-white mr-2' />
                        <h3 className='text-lg font-medium'>{city}</h3>
                    </div>
                ))}
            </div>

    </div>
  )
}

export default Area