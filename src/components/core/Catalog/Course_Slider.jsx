import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"

import "swiper/css"
import "swiper/css/free-mode"
import "swiper/css/pagination"

import { FreeMode, Pagination } from "swiper"

import { FaBookOpen } from "react-icons/fa"
import { motion } from "framer-motion"

import Course_Card from "./Course_Card"

function Course_Slider({ Courses }) {
  return (
    <>
      {Courses?.length ? (
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <Swiper
            slidesPerView={1}
            spaceBetween={20}
            loop={true}
            modules={[FreeMode, Pagination]}
            pagination={{ clickable: true }}
            breakpoints={{
              480: {
                slidesPerView: 1,
              },
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
              1280: {
                slidesPerView: 4,
              },
            }}
            className="pb-10"
          >
            {Courses?.map((course, i) => (
              <SwiperSlide key={i}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <Course_Card course={course} Height={"h-[250px]"} />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center gap-4">

          <FaBookOpen className="text-5xl text-yellow-50 animate-pulse" />

          <p className="text-xl font-semibold text-richblack-5">
            No Course Found
          </p>

          <p className="text-richblack-300 text-sm">
            New courses will appear here soon
          </p>

        </div>
      )}
    </>
  )
}

export default Course_Slider