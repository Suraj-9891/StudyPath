import { useSelector } from "react-redux"
import { motion } from "framer-motion"

import { FaShoppingCart } from "react-icons/fa"
import { BsCartX } from "react-icons/bs"
import { HiOutlineShoppingBag } from "react-icons/hi"

import RenderCartCourses from "./RenderCartCourses"
import RenderTotalAmount from "./RenderTotalAmount"

export default function Cart() {
  const { total, totalItems } = useSelector((state) => state.cart)
  const { paymentLoading } = useSelector((state) => state.course)

  if (paymentLoading)
    return (
      <div className="flex min-h-screen items-center justify-center bg-richblack-900">
        <div className="spinner"></div>
      </div>
    )

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto w-11/12 max-w-[1200px] py-10 text-richblack-5"
    >
      
      {/* Header */}
      <div className="flex flex-col gap-3">

        <div className="flex items-center gap-3">
          <FaShoppingCart className="text-3xl text-yellow-50" />

          <h1 className="text-3xl font-semibold md:text-4xl">
            Shopping Cart
          </h1>
        </div>

        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-richblack-600 to-transparent"></div>

        <p className="flex items-center gap-2 text-sm font-medium text-richblack-300 md:text-base">
          <HiOutlineShoppingBag className="text-lg text-yellow-50" />
          {totalItems} Courses in Cart
        </p>

      </div>

      {/* Cart Content */}
      {total > 0 ? (
        <div className="mt-10 flex flex-col-reverse gap-8 lg:flex-row lg:items-start">
          
          {/* Cart Courses */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="flex-1 rounded-xl border border-richblack-700 bg-richblack-800/50 p-6 backdrop-blur-sm"
          >
            <RenderCartCourses />
          </motion.div>

          {/* Total Amount */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full lg:w-[320px]"
          >
            <div className="rounded-xl border border-richblack-700 bg-richblack-800/60 p-6 shadow-lg backdrop-blur-sm">
              <RenderTotalAmount />
            </div>
          </motion.div>

        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-16 flex flex-col items-center justify-center gap-5 rounded-xl border border-richblack-700 bg-richblack-800/40 p-12 text-center backdrop-blur-sm"
        >

          <BsCartX className="text-6xl text-richblack-400" />

          <p className="text-2xl font-semibold text-richblack-100">
            Your cart is empty
          </p>

          <p className="text-sm text-richblack-400">
            Looks like you haven't added any courses yet.
          </p>

        </motion.div>
      )}
    </motion.div>
  )
}