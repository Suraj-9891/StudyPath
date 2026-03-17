import { useEffect, useState } from "react"
import { VscAdd } from "react-icons/vsc"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

import { fetchInstructorCourses } from "../../../services/operations/courseDetailsAPI"
import IconBtn from "../../Common/IconBtn"
import CoursesTable from "./InstructorCourses/CoursesTable"

export default function MyCourses() {
  const { token } = useSelector((state) => state.auth)
  const navigate = useNavigate()

  const [courses, setCourses] = useState([])

  useEffect(() => {
    const fetchCourses = async () => {
      const result = await fetchInstructorCourses(token)
      if (result) {
        setCourses(result)
      }
    }

    fetchCourses()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="w-full flex flex-col gap-8">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div className="flex flex-col gap-1">
          <h1 className="text-3xl md:text-4xl font-bold text-richblack-5">
            My Courses
          </h1>

          <p className="text-richblack-300 text-sm">
            Manage and track all your created courses
          </p>
        </div>

        {/* Add Course Button */}
        <div className="w-fit">
          <IconBtn
            text="Add Course"
            onclick={() => navigate("/dashboard/add-course")}
            className="flex items-center gap-2 rounded-lg px-5 py-2 transition-all duration-200 hover:scale-105"
          >
            <VscAdd className="text-lg" />
          </IconBtn>
        </div>

      </div>

      {/* Courses Table Section */}
      <div className="rounded-xl border border-richblack-700 bg-richblack-800 p-4 sm:p-6 shadow-lg">

        {courses && (
          <CoursesTable
            courses={courses}
            setCourses={setCourses}
          />
        )}

      </div>

    </div>
  )
}