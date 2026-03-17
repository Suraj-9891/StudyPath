import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

import { FaBook, FaUsers, FaRupeeSign, FaPlusCircle } from "react-icons/fa"

import { fetchInstructorCourses } from "../../../services/operations/courseDetailsAPI"
import { getInstructorData } from "../../../services/operations/profileAPI"
import InstructorChart from "./InstructorDashboard/InstructorChart"

export default function Instructor() {
  const { token } = useSelector((state) => state.auth)
  const { user } = useSelector((state) => state.profile)

  const [loading, setLoading] = useState(false)
  const [instructorData, setInstructorData] = useState(null)
  const [courses, setCourses] = useState([])

  useEffect(() => {
    ;(async () => {
      setLoading(true)

      const instructorApiData = await getInstructorData(token)
      const result = await fetchInstructorCourses(token)

      if (instructorApiData.length) setInstructorData(instructorApiData)
      if (result) setCourses(result)

      setLoading(false)
    })()
  }, [])

  const totalAmount = instructorData?.reduce(
    (acc, curr) => acc + curr.totalAmountGenerated,
    0
  )

  const totalStudents = instructorData?.reduce(
    (acc, curr) => acc + curr.totalStudentsEnrolled,
    0
  )

  return (
    <div className="space-y-8">

      {/* Greeting */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-richblack-5">
          Hi {user?.firstName} 👋
        </h1>
        <p className="text-richblack-200">
          Let's start something new
        </p>
      </div>

      {loading ? (
        <div className="grid place-items-center py-20">
          <div className="spinner"></div>
        </div>
      ) : courses.length > 0 ? (
        <div className="space-y-8">

          {/* Chart + Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Chart */}
            <div className="lg:col-span-2">
              {totalAmount > 0 || totalStudents > 0 ? (
                <InstructorChart courses={instructorData} />
              ) : (
                <div className="rounded-xl border border-richblack-700 bg-richblack-800 p-6">
                  <p className="text-lg font-bold text-richblack-5">
                    Visualize
                  </p>
                  <p className="mt-4 text-lg text-richblack-200">
                    Not Enough Data To Visualize
                  </p>
                </div>
              )}
            </div>

            {/* Statistics */}
            <div className="flex flex-col gap-6 rounded-xl border border-richblack-700 bg-richblack-800 p-6">

              <p className="text-lg font-bold text-richblack-5">
                Statistics
              </p>

              <div className="space-y-6">

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-richblack-200">
                    <FaBook />
                    Total Courses
                  </div>
                  <p className="text-2xl font-semibold text-richblack-50">
                    {courses.length}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-richblack-200">
                    <FaUsers />
                    Total Students
                  </div>
                  <p className="text-2xl font-semibold text-richblack-50">
                    {totalStudents}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-richblack-200">
                    <FaRupeeSign />
                    Total Income
                  </div>
                  <p className="text-2xl font-semibold text-richblack-50">
                    ₹ {totalAmount}
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Courses */}
          <div className="rounded-xl border border-richblack-700 bg-richblack-800 p-6">

            <div className="flex items-center justify-between flex-wrap gap-2">

              <p className="text-lg font-bold text-richblack-5">
                Your Courses
              </p>

              <Link to="/dashboard/my-courses">
                <p className="text-sm font-semibold text-yellow-50">
                  View All
                </p>
              </Link>

            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {courses.slice(0, 3).map((course) => (
                <motion.div
                  key={course._id}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden rounded-lg border border-richblack-700 bg-richblack-900"
                >

                  <img
                    src={course.thumbnail}
                    alt={course.courseName}
                    className="h-[200px] w-full object-cover"
                  />

                  <div className="p-4 space-y-2">

                    <p className="text-sm font-medium text-richblack-50">
                      {course.courseName}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-richblack-300">
                      <span>{course.studentsEnroled.length} students</span>
                      <span>|</span>
                      <span>₹ {course.price}</span>
                    </div>

                  </div>

                </motion.div>
              ))}

            </div>

          </div>

        </div>
      ) : (
        <div className="mt-20 rounded-xl border border-richblack-700 bg-richblack-800 p-10 text-center">

          <p className="text-2xl font-bold text-richblack-5">
            You have not created any courses yet
          </p>

          <Link to="/dashboard/add-course">
            <p className="mt-4 flex items-center justify-center gap-2 text-lg font-semibold text-yellow-50">
              <FaPlusCircle />
              Create a course
            </p>
          </Link>

        </div>
      )}
    </div>
  )
}