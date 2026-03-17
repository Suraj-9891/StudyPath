import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { FaRegStar, FaStar, FaUserTie } from "react-icons/fa"
import { motion } from "framer-motion"

import GetAvgRating from "../../../utils/avgRating"
import RatingStars from "../../Common/RatingStars"

function Course_Card({ course, Height }) {
  const [avgReviewCount, setAvgReviewCount] = useState(0)

  useEffect(() => {
    const count = GetAvgRating(course.ratingAndReviews)
    setAvgReviewCount(count)
  }, [course])

  return (
    <Link to={`/courses/${course._id}`}>
      <motion.div
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.25 }}
        className="group flex flex-col overflow-hidden rounded-xl border border-richblack-700 bg-richblack-800/40 backdrop-blur-md shadow-lg hover:shadow-2xl transition-all duration-300"
      >
        {/* Thumbnail */}
        <div className="overflow-hidden">
          <img
            src={course?.thumbnail}
            alt="course thumbnail"
            className={`${Height} w-full object-cover transition-transform duration-500 group-hover:scale-110`}
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3 p-4">

          {/* Course Title */}
          <p className="text-lg md:text-xl font-semibold text-richblack-5 line-clamp-2 group-hover:text-yellow-50 transition">
            {course?.courseName}
          </p>

          {/* Instructor */}
          <p className="flex items-center gap-2 text-sm text-richblack-300">
            <FaUserTie className="text-yellow-50" />
            {course?.instructor?.firstName} {course?.instructor?.lastName}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-yellow-50 font-semibold">
              {avgReviewCount || 0}
            </span>

            <RatingStars Review_Count={avgReviewCount} />

            <span className="text-richblack-400 text-sm">
              ({course?.ratingAndReviews?.length} Ratings)
            </span>
          </div>

          {/* Price */}
          <p className="text-xl font-bold text-richblack-5">
            ₹ {course?.price}
          </p>

        </div>
      </motion.div>
    </Link>
  )
}

export default Course_Card