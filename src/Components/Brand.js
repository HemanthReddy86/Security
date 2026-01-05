import React from 'react'
import Brand1 from '../assets/slider/Homepage/Brand/bitcoin.png'
import Brand2 from '../assets/slider/Homepage/Brand/download.png'
import Brand3 from '../assets/slider/Homepage/Brand/MySQL.png'
import Brand4 from '../assets/slider/Homepage/Brand/Operating.png'
import Brand5 from '../assets/slider/Homepage/Brand/reactjs.png'
import Brand6 from '../assets/slider/Homepage/Brand/spring.png'
import Marquee from "react-fast-marquee";

const brands = [
    Brand1,
    Brand2,
    Brand3,
    Brand4,
    Brand5,
    Brand6,
]

const Brand = () => {
  return (
    <div className='border-t border-gray-300'>
        <Marquee speed={100} gradient={false} pauseOnHover={true}>
            {brands.map((brand, index) => (
                <div key={index} className='w-22 md:w-48 h-20 md:h-28 py-2 md:py-4 flex items-center space-x-8'>
                    <img src={brand} alt={`Brand ${index + 1}`} className='h-12 md:h-28' />
                </div>
            ))}
        </Marquee>
    </div>
  )
}

export default Brand