import React, { useEffect, useState } from 'react'

import { Swiper, SwiperSlide } from 'swiper/react';

import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import BookCard from '../books/BookCard';
import { useFetchAllBooksQuery } from '../../redux/features/books/booksApi';

const Recommened = () => {

      const {data: books = []} = useFetchAllBooksQuery();
      
  return (
    <div className='py-16'>
        <h2 className="text-xl font-bold mb-4">Recomended</h2>
        <Swiper
        slidesPerView={1}
        spaceBetween={30}
        
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 2,
            spaceBetween: 50,
          },

          1180: {
             slidesPerView: 3,
            spaceBetween: 50,
          }
        }}
        modules={[Pagination]}
        className="mySwiper"
      >

        {
        books.length > 0 && books.slice(8,18).map((book, index) =>(
             <SwiperSlide key={index}> 
             <BookCard book={book}/>
       </SwiperSlide>

        ))
           
      }
   
      </Swiper>

    </div>
  )
}

export default Recommened
