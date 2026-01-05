import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import "swiper/css/pagination";
import { Autoplay, Pagination } from 'swiper/modules';
import { FaQuoteLeft, FaUserCircle } from 'react-icons/fa';

const reviewsData = [
    {
        id: 1,
        name: "John Doe",
        position: "CEO, Company A",
        review: "Security Guardian provided excellent service and ensured the safety of our premises. Highly recommend!"
    },
    {
        id: 2,
        name: "Jane Smith",
        position: "Manager, Company B",
        review: "The professionalism and dedication of the security guards were outstanding. We feel much safer now."
    },
    {
        id: 3,
        name: "Mike Johnson",
        position: "Director, Company C",
        review: "The security team at Security Guardian is top-notch. They've been protecting our business for years."
    },
    {
        id: 4,
        name: "Emily Davis",
        position: "Owner, Company D",
        review: "I am extremely satisfied with the services provided by Security Guardian. Their guards are reliable and vigilant."
    },
    {
        id: 5,
        name: "David Wilson",
        position: "Supervisor, Company E",
        review: "Security Guardian has exceeded our expectations in every way. Their attention to detail is impressive."
    },
    {
        id: 6,
        name: "Sarah Brown",
        position: "HR Head, Company F",
        review: "The security solutions offered by Security Guardian are tailored to our needs. Their team is professional and courteous."
    }
]

const Clients = () => {
    return (
        <div className='py-20 bg-gray-100'>
            <div className='max-w-7xl mx-auto'>
                <h2 className='text-3xl text-center font-bold mb-2'>What Our Clients Say</h2>
                <p className='text-center text-gray-600 mb-12'>Hear from our satisfied clients about their experience with our security services.</p>
            
            <Swiper 
                modules={[Autoplay, Pagination]}
                loop={true}
                autoplay={{ delay: 3000, disableOnInteraction: false}}                
                slidesPerView={1}
                speed={1000}
                breakpoints={{
                    1024: {
                        slidesPerView: 3
                    }
                }}
                pagination={{ clickable: true, dynamicBullets: true }}
            >
                {reviewsData.map((review) => (
                    <SwiperSlide key={review.id}>
                        <div className='relative bg-white p-6 m-4 flex flex-col justify-between border border-sky-500 border-2'>
                            <FaQuoteLeft className='absolute top-4 right-4 text-sky-500 text-3xl'/>
                            <div className='flex items-center space-x-4 mb-2'>
                                <FaUserCircle  className='text-4xl text-sky-500'/>
                                <div className=" flex flex-col justify-start items-start">
                                <div className="font-bold text-gray-900">{review.name}</div>
                                <div className="text-gray-600 text-xs">{review.position}</div>
                            </div>
                            </div>
                            <div className='text-gray-700 mb-4'>{review.review}</div>
                            
                        </div>
                    </SwiperSlide>
                ))}

            </Swiper>
            </div>
        </div>
    )
}

export default Clients