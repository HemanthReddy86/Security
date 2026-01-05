import React from 'react'
import Hero1 from '../assets/slider/1.png'
import Hero2 from '../assets/slider/2.png'
import Hero3 from '../assets/slider/3.png'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import { Autoplay, EffectFade } from 'swiper/modules';  

const Carousel = () => {
  return (
    <div>
        <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            autoplay={{
                delay: 3000,
                disableOnInteraction: false,
            }}
            fadeEffect={{crossFade: true}}
            slidesPerView={1}
            speed={1000}
        >
            <SwiperSlide>
        
        <div className='relative h-[50vh] lg:h-[90vh] overflow-hidden'>
            <div className='relative h-full w-full'>
                <img src={Hero1} alt="Carousel Image" className='w-full h-full object-cover'/>
                    <div className='absolute inset-0 bg-gradient-to-t from-black via-sky-800/50 to-sky-900/10'></div>
            </div>
            <div className='absolute inset-0 flex items-center text-white justify-start max-w-7xl mx-auto px-4 lg:px-0'>
                <div className='max-w-lg px-12 lg:px-0'>
                    <h1 className='text-2xl lg:text-5xl font-bold mb-4'>Professional Security Guard Services in{""} <span className='text-sky-500'>Texas</span></h1>
                    <p className='lg:text-xl'>Ensuring Safety and Security with Expert Guard Services</p>
                </div>
            </div>
        </div>
        </SwiperSlide>
            <SwiperSlide>
        
        <div className='relative h-[50vh] lg:h-[90vh] overflow-hidden'>
            <div className='relative h-full w-full'>
                <img src={Hero2} alt="Carousel Image" className='w-full h-full object-cover'/>
                    <div className='absolute inset-0 bg-gradient-to-t from-black via-sky-800/50 to-sky-900/10'></div>
            </div>
            <div className='absolute inset-0 flex items-center text-white justify-start max-w-7xl mx-auto px-4 lg:px-0'>
                <div className='max-w-lg px-12 lg:px-0'>
                    <h1 className='text-2xl lg:text-5xl font-bold mb-4'>Welcome to the{""} <span className='text-sky-500'>Security Guardian</span></h1>
                    <p className='lg:text-xl'>Years of experience in delivering excellence. Years of experience in delivering excellence.</p>
                </div>
            </div>
        </div>
        </SwiperSlide>
            <SwiperSlide>
        
        <div className='relative h-[50vh] lg:h-[90vh] overflow-hidden'>
            <div className='relative h-full w-full'>
                <img src={Hero3} alt="Carousel Image" className='w-full h-full object-cover'/>
                    <div className='absolute inset-0 bg-gradient-to-t from-black via-sky-800/50 to-sky-900/10'></div>
            </div>
            <div className='absolute inset-0 flex items-center text-white justify-start max-w-7xl mx-auto px-4 lg:px-0'>
                <div className='max-w-lg px-12 lg:px-0'>
                    <h1 className='text-2xl lg:text-5xl font-bold mb-4'>Serving Your Community with{""} <span className='text-sky-500'>Security Guardian</span></h1>
                    <p className='lg:text-xl'>Committed to making a difference locally. Committed to making a difference locally.</p>
                </div>
            </div>
        </div>
        </SwiperSlide>
        </Swiper>
    </div>
  )
}

export default Carousel