import { useEffect, useState } from "react"
import ProgressBar from "@ramonak/react-progress-bar"
import { BiDotsVerticalRounded } from "react-icons/bi"
import { MdPlayCircle } from "react-icons/md"
import { FaRegClock } from "react-icons/fa"
import { motion } from "framer-motion"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { FaRegSadTear } from "react-icons/fa"
import { MdOutlineSchool } from "react-icons/md"

import { getUserEnrolledCourses } from "../../../services/operations/profileAPI"

export default function EnrolledCourses() {
  const { token } = useSelector((state) => state.auth)
  const navigate = useNavigate()

  const [enrolledCourses, setEnrolledCourses] = useState(null)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await getUserEnrolledCourses(token)

        const filterPublishCourse = res.filter((ele) => ele.status !== "Draft")

        setEnrolledCourses(filterPublishCourse)
      } catch (error) {
        console.log("Could not fetch enrolled courses.")
      }
    })()
  }, [])

  return (
    <>
      {/* Heading */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl md:text-4xl font-bold text-richblack-5 flex items-center gap-3">
          <MdPlayCircle className="text-yellow-50 text-4xl" />
          Enrolled Courses
        </h1>
      </div>

      {/* Loader */}
      {!enrolledCourses ? (
        <div className="grid min-h-[60vh] place-items-center">
          <div className="spinner"></div>
        </div>
      ) : !enrolledCourses.length ? (
        <p className="flex flex-col items-center justify-center h-[30vh] w-full gap-4 text-richblack-200">

  <MdOutlineSchool className="text-6xl text-yellow-50 animate-bounce" />

  <span className="text-xl font-semibold">
    You have not enrolled in any course yet
  </span>

  <span className="flex items-center gap-2 text-sm text-richblack-400">
    <FaRegSadTear className="text-yellow-50" />
    Start learning by enrolling in your first course
  </span>

</p>
      ) : (
        <div className="my-10 grid gap-6">
          {enrolledCourses.map((course, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.01 }}
              className="group flex flex-col md:flex-row items-start md:items-center gap-5 rounded-xl border border-richblack-700 bg-richblack-800/40 backdrop-blur-lg p-5 shadow-lg hover:border-yellow-50 transition-all duration-300"
            >
              {/* Course Info */}
              <div
                className="flex w-full md:w-[50%] cursor-pointer items-center gap-4"
                onClick={() => {
                  navigate(
                    `/view-course/${course?._id}/section/${course.courseContent?.[0]?._id}/sub-section/${course.courseContent?.[0]?.subSection?.[0]?._id}`
                  )
                }}
              >
                {/* Thumbnail */}
                <img
                  src={course.thumbnail}
                  alt="course_img"
                  className="h-16 w-16 md:h-20 md:w-20 rounded-lg object-cover shadow-md"
                />

                {/* Title */}
                <div className="flex flex-col gap-1 max-w-xs">
                  <p className="font-semibold text-lg text-richblack-5 group-hover:text-yellow-50 transition">
                    {course.courseName}
                  </p>

                  <p className="text-sm text-richblack-300">
                    {course.courseDescription.length > 60
                      ? `${course.courseDescription.slice(0, 60)}...`
                      : course.courseDescription}
                  </p>
                </div>
              </div>

              {/* Duration */}
              <div className="flex items-center gap-2 text-richblack-200 w-full md:w-[20%]">
                <FaRegClock className="text-yellow-50" />
                {course?.totalDuration}
              </div>

              {/* Progress */}
              <div className="flex flex-col gap-2 w-full md:flex-1">
                <div className="flex justify-between text-sm text-richblack-200">
                  <p>Progress</p>
                  <p className="font-semibold text-yellow-50">
                    {course.progressPercentage || 0}%
                  </p>
                </div>

                <ProgressBar
                  completed={course.progressPercentage || 0}
                  height="8px"
                  isLabelVisible={false}
                  bgColor="#FFD60A"
                  baseBgColor="#2C333F"
                />
              </div>

              {/* Menu */}
              <div className="text-richblack-200 hover:text-yellow-50 cursor-pointer text-xl">
                <BiDotsVerticalRounded />
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </>
  )
}