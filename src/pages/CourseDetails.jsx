import React, { useEffect, useState } from "react"
import { BiInfoCircle } from "react-icons/bi"
import { HiOutlineGlobeAlt } from "react-icons/hi"
import { ReactMarkdown } from "react-markdown/lib/react-markdown"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"

import ConfirmationModal from "../components/Common/ConfirmationModal"
import Footer from "../components/Common/Footer"
import RatingStars from "../components/Common/RatingStars"
import CourseAccordionBar from "../components/core/Course/CourseAccordionBar"
import CourseDetailsCard from "../components/core/Course/CourseDetailsCard"
import { formatDate } from "../services/formatDate"
import { fetchCourseDetails } from "../services/operations/courseDetailsAPI"
import { BuyCourse } from "../services/operations/studentFeaturesAPI"
import GetAvgRating from "../utils/avgRating"
import Error from "./Error"
import { FaCheckCircle } from "react-icons/fa"
import { FaBookOpen, FaPlayCircle } from "react-icons/fa"
import { FaBolt, FaShoppingCart } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";

function CourseDetails() {
  const { user } = useSelector((state) => state.profile)
  const { token } = useSelector((state) => state.auth)
  const { loading } = useSelector((state) => state.profile)
  const { paymentLoading } = useSelector((state) => state.course)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // Getting courseId from url parameter
  const { courseId } = useParams()
  // console.log(`course id: ${courseId}`)

  // Declear a state to save the course details
  const [response, setResponse] = useState(null)
  const [confirmationModal, setConfirmationModal] = useState(null)
  useEffect(() => {
    // Calling fetchCourseDetails fucntion to fetch the details
    ;(async () => {
      try {
        const res = await fetchCourseDetails(courseId)
        // console.log("course details res: ", res)
        setResponse(res)
      } catch (error) {
        console.log("Could not fetch Course Details")
      }
    })()
  }, [courseId])

  // console.log("response: ", response)

  // Calculating Avg Review count
  const [avgReviewCount, setAvgReviewCount] = useState(0)
  useEffect(() => {
    const count = GetAvgRating(response?.data?.courseDetails.ratingAndReviews)
    setAvgReviewCount(count)
  }, [response])
  // console.log("avgReviewCount: ", avgReviewCount)

  // // Collapse all
  // const [collapse, setCollapse] = useState("")
  const [isActive, setIsActive] = useState(Array(0))
  const handleActive = (id) => {
    // console.log("called", id)
    setIsActive(
      !isActive.includes(id)
        ? isActive.concat([id])
        : isActive.filter((e) => e != id)
    )
  }

  // Total number of lectures
  const [totalNoOfLectures, setTotalNoOfLectures] = useState(0)
  useEffect(() => {
    let lectures = 0
    response?.data?.courseDetails?.courseContent?.forEach((sec) => {
      lectures += sec.subSection.length || 0
    })
    setTotalNoOfLectures(lectures)
  }, [response])

  if (loading || !response) {
    return (
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
        <div className="spinner"></div>
      </div>
    )
  }
  if (!response.success) {
    return <Error />
  }

  const {
    _id: course_id,
    courseName,
    courseDescription,
    thumbnail,
    price,
    whatYouWillLearn,
    courseContent,
    ratingAndReviews,
    instructor,
    studentsEnroled,
    createdAt,
  } = response.data?.courseDetails

  const handleBuyCourse = () => {
    if (token) {
      BuyCourse(token, [courseId], user, navigate, dispatch)
      return
    }
    setConfirmationModal({
      text1: "You are not logged in!",
      text2: "Please login to Purchase Course.",
      btn1Text: "Login",
      btn2Text: "Cancel",
      btn1Handler: () => navigate("/login"),
      btn2Handler: () => setConfirmationModal(null),
    })
  }

  if (paymentLoading) {
    // console.log("payment loading")
    return (
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <>
      <div className={`relative w-full bg-richblack-800`}>
        {/* Hero Section */}
        <div className="mx-auto box-content px-4 lg:w-[1260px] 2xl:relative ">
          <div className="mx-auto grid min-h-[450px] max-w-maxContentTab justify-items-center py-8 lg:mx-0 lg:justify-items-start lg:py-0 xl:max-w-[810px]">
            <div className="relative block max-h-[30rem] lg:hidden">
              <div className="absolute bottom-0 left-0 h-full w-full shadow-[#161D29_0px_-64px_36px_-28px_inset]"></div>
              <img
                src={thumbnail}
                alt="course thumbnail"
                className="aspect-auto w-full"
              />
            </div>
            <div
              className={`z-30 my-5 flex flex-col justify-center gap-4 py-5 text-lg text-richblack-5`}
            >
              <div>
                <p className="text-4xl font-bold text-richblack-5 sm:text-[42px]">
                  {courseName}
                </p>
              </div>
              <p className={`text-richblack-200`}>{courseDescription}</p>
              <div className="text-md flex flex-wrap items-center gap-2">
                <span className="text-yellow-25">{avgReviewCount}</span>
                <RatingStars Review_Count={avgReviewCount} Star_Size={24} />
                <span>{`(${ratingAndReviews.length} reviews)`}</span>
                <span>{`${studentsEnroled.length} students enrolled`}</span>
              </div>
              <div>
                <p className="flex items-center gap-2 text-sm md:text-base font-medium text-richblack-300 transition-all duration-300 hover:text-yellow-50">
  <FaUserTie className="text-yellow-50 text-lg" />
  <span className="text-richblack-400">Created By</span>
  <span className="font-semibold text-yellow-50">
    {`${instructor.firstName} ${instructor.lastName}`}
  </span>
</p>
              </div>
             <div className="flex flex-wrap gap-4 text-sm md:text-base">
  
  <p className="flex items-center gap-3 rounded-lg border border-richblack-700 bg-richblack-800 px-4 py-2 text-richblack-100 shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]">
    <span className="flex items-center justify-center rounded-full bg-blue-500/20 p-1.5">
      <BiInfoCircle className="text-blue-400 text-lg" />
    </span>
    <span>
      Created at <span className="font-semibold">{formatDate(createdAt)}</span>
    </span>
  </p>

  <p className="flex items-center gap-3 rounded-lg border border-richblack-700 bg-richblack-800 px-4 py-2 text-richblack-100 shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02]">
    <span className="flex items-center justify-center rounded-full bg-green-500/20 p-1.5">
      <HiOutlineGlobeAlt className="text-green-400 text-lg" />
    </span>
    <span className="font-medium">English</span>
  </p>

</div>
            </div>
            <div className="flex w-full flex-col gap-4 border-y border-y-richblack-500 py-4 lg:hidden">
              <p className="space-x-3 pb-4 text-3xl font-semibold text-richblack-5">
                Rs. {price}
              </p>
<button
  className="yellowButton flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-lg"
  onClick={handleBuyCourse}
>
  <FaBolt className="text-lg shrink-0 flex items-center justify-center" />
  <span>Buy Now</span>
</button>

<button
  className="blackButton flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 hover:bg-richblack-700"
>
  <FaShoppingCart className="text-lg shrink-0 flex items-center justify-center" />
  <span>Add to Cart</span>
</button>
            </div>
          </div>
          {/* Courses Card */}
          <div className="right-[1rem] top-[60px] mx-auto hidden min-h-[600px] w-1/3 max-w-[410px] translate-y-24 md:translate-y-0 lg:absolute  lg:block">
            <CourseDetailsCard
              course={response?.data?.courseDetails}
              setConfirmationModal={setConfirmationModal}
              handleBuyCourse={handleBuyCourse}
            />
          </div>
        </div>
      </div>
      <div className="mx-auto box-content px-4 text-start text-richblack-5 lg:w-[1260px]">
        <div className="mx-auto max-w-maxContentTab lg:mx-0 xl:max-w-[810px]">
        
{/* What will you learn section */}
<div className="my-10 rounded-2xl border border-richblack-700 bg-richblack-800/40 p-6 sm:p-8 shadow-lg">

  {/* Heading */}
  <p className="text-2xl sm:text-3xl font-semibold text-richblack-5">
    What you'll learn
  </p>

  {/* Content */}
  <div className="mt-6">
    <ReactMarkdown
      components={{
        ul: ({ children }) => (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {children}
          </ul>
        ),
        li: ({ children }) => (
          <li className="flex items-start gap-3 text-richblack-100 leading-relaxed">
            <FaCheckCircle className="mt-1 min-w-[20px] text-yellow-50 text-lg" />
            <span className="text-sm sm:text-base">{children}</span>
          </li>
        ),
      }}
    >
      {whatYouWillLearn}
    </ReactMarkdown>
  </div>
</div>

        {/* Course Content Section */}
<div className="max-w-[830px]">

  {/* Header */}
  <div className="flex flex-col gap-4">

    <p className="text-2xl sm:text-3xl font-semibold text-richblack-5">
      Course Content
    </p>

    {/* Stats Bar */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 
    rounded-xl border border-richblack-700 bg-richblack-800/40 p-4">

      <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base text-richblack-200">

        <span className="flex items-center gap-2">
          <FaBookOpen className="text-yellow-50" />
          {courseContent.length} section(s)
        </span>

        <span className="flex items-center gap-2">
          <FaPlayCircle className="text-yellow-50" />
          {totalNoOfLectures} lecture(s)
        </span>

        <span className="text-richblack-300">
          {response.data?.totalDuration} total length
        </span>

      </div>

      <button
        className="text-yellow-50 text-sm sm:text-base font-medium hover:underline"
        onClick={() => setIsActive([])}
      >
        Collapse all sections
      </button>

    </div>

  </div>

  {/* Course Details Accordion */}
  <div className="py-6 space-y-4">
    {courseContent?.map((course, index) => (
      <CourseAccordionBar
        course={course}
        key={index}
        isActive={isActive}
        handleActive={handleActive}
      />
    ))}
  </div>

  {/* Author Details */}
  <div className="mb-12 mt-6 rounded-xl border border-richblack-700 bg-richblack-800/40 p-6">

    <p className="text-2xl sm:text-3xl font-semibold text-richblack-5">
      Author
    </p>

    <div className="flex items-center gap-4 py-5">

      <img
        src={
          instructor.image
            ? instructor.image
            : `https://api.dicebear.com/5.x/initials/svg?seed=${instructor.firstName} ${instructor.lastName}`
        }
        alt="Author"
        className="h-14 w-14 rounded-full object-cover border border-richblack-600"
      />

      <p className="text-lg font-medium text-richblack-5">
        {`${instructor.firstName} ${instructor.lastName}`}
      </p>

    </div>

    <p className="text-richblack-200 leading-relaxed text-sm sm:text-base">
      {instructor?.additionalDetails?.about}
    </p>

  </div>

</div>
        </div>
      </div>
      <Footer />
      {confirmationModal && <ConfirmationModal modalData={confirmationModal} />}
    </>
  )
}

export default CourseDetails
