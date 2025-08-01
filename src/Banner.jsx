import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

function Banner() {
  return (
    <>
      <div className="container mx-auto">
            <Swiper
        slidesPerView={1}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
            <img className='w-full' src="https://www.merokirana.com/archive/KiranaOffer/c2897c735aaa4534bffad05c1e996a3a.jpg" alt="" />
        </SwiperSlide>
               <SwiperSlide>
            <img className='w-full' src="https://www.merokirana.com/archive/KiranaOffer/c2897c735aaa4534bffad05c1e996a3a.jpg" alt="" />
        </SwiperSlide>
      </Swiper>
      </div>
    </>
  )
}

export default Banner
