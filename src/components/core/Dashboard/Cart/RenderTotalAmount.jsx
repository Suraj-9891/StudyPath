import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { FaCreditCard } from "react-icons/fa"

import { BuyCourse } from "../../../../services/operations/studentFeaturesAPI"
import IconBtn from "../../../Common/IconBtn"

export default function RenderTotalAmount() {
  const { total, cart } = useSelector((state) => state.cart)
  const { token } = useSelector((state) => state.auth)
  const { user } = useSelector((state) => state.profile)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleBuyCourse = () => {
    const courses = cart.map((course) => course._id)
    BuyCourse(token, courses, user, navigate, dispatch)
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full min-w-[280px] rounded-xl border border-richblack-700 bg-richblack-800/70 p-6 shadow-lg backdrop-blur-sm"
    >
      
      {/* Title */}
      <div className="flex items-center gap-2 mb-4">
        <FaCreditCard className="text-yellow-50 text-lg" />
        <p className="text-lg font-semibold text-richblack-5">
          Cart Summary
        </p>
      </div>

      <div className="h-[1px] w-full bg-richblack-700 mb-4"></div>

      {/* Total Section */}
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-richblack-300">
          Total Amount
        </p>

        <p className="text-3xl font-bold text-yellow-100">
          ₹ {total}
        </p>
      </div>

      {/* Checkout Button */}
      <div className="mt-6">
        <IconBtn
          text="Buy Now"
          onclick={handleBuyCourse}
          customClasses="w-full justify-center gap-2 text-base"
        />
      </div>

    </motion.div>
  )
}