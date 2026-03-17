import { FaStar } from "react-icons/fa"
import { RiDeleteBin6Line } from "react-icons/ri"
import ReactStars from "react-rating-stars-component"
import { useDispatch, useSelector } from "react-redux"
import { motion } from "framer-motion"

import { removeFromCart } from "../../../../slices/cartSlice"

export default function RenderCartCourses() {
  const { cart } = useSelector((state) => state.cart)
  const dispatch = useDispatch()

  return (
    <div className="flex flex-1 flex-col gap-6">
      {cart.map((course, indx) => (
        <motion.div
          key={course._id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: indx * 0.1 }}
          className="flex w-full flex-col gap-6 rounded-xl border border-richblack-700 bg-richblack-800/60 p-5 backdrop-blur-sm transition-all hover:shadow-lg md:flex-row md:items-start md:justify-between"
        >
          
          {/* Left Section */}
          <div className="flex flex-1 flex-col gap-4 sm:flex-row">
            
            <img
              src={course?.thumbnail}
              alt={course?.courseName}
              className="h-[150px] w-full rounded-lg object-cover sm:w-[220px]"
            />

            <div className="flex flex-col space-y-2">
              
              <p className="text-lg font-semibold text-richblack-5 md:text-xl">
                {course?.courseName}
              </p>

              <p className="text-sm text-richblack-300">
                {course?.category?.name}
              </p>

              {/* Rating */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium text-yellow-5">4.5</span>

                <ReactStars
                  count={5}
                  value={course?.ratingAndReviews?.length}
                  size={18}
                  edit={false}
                  activeColor="#ffd700"
                  emptyIcon={<FaStar />}
                  fullIcon={<FaStar />}
                />

                <span className="text-sm text-richblack-400">
                  {course?.ratingAndReviews?.length} Ratings
                </span>
              </div>

            </div>
          </div>

          {/* Right Section */}
          <div className="flex flex-row items-center justify-between gap-4 md:flex-col md:items-end">

            <button
              onClick={() => dispatch(removeFromCart(course._id))}
              className="flex items-center gap-2 rounded-lg border border-richblack-600 bg-richblack-700 px-4 py-2 text-sm text-pink-200 transition-all hover:bg-pink-900 hover:text-pink-100"
            >
              <RiDeleteBin6Line className="text-lg" />
              <span>Remove</span>
            </button>

            <p className="text-2xl font-semibold text-yellow-100 md:text-3xl">
              ₹ {course?.price}
            </p>

          </div>

        </motion.div>
      ))}
    </div>
  )
}