import { useDispatch, useSelector } from "react-redux"
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table"

import { setCourse, setEditCourse } from "../../../../slices/courseSlice"
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"

import { useState } from "react"
import { FaCheck } from "react-icons/fa"
import { FiEdit2 } from "react-icons/fi"
import { HiClock } from "react-icons/hi"
import { RiDeleteBin6Line } from "react-icons/ri"
import { useNavigate } from "react-router-dom"

import { formatDate } from "../../../../services/formatDate"
import {
  deleteCourse,
  fetchInstructorCourses,
} from "../../../../services/operations/courseDetailsAPI"

import { COURSE_STATUS } from "../../../../utils/constants"
import ConfirmationModal from "../../../Common/ConfirmationModal"

export default function CoursesTable({ courses, setCourses }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { token } = useSelector((state) => state.auth)

  const [loading, setLoading] = useState(false)
  const [confirmationModal, setConfirmationModal] = useState(null)

  const TRUNCATE_LENGTH = 30

  const handleCourseDelete = async (courseId) => {
    setLoading(true)
    await deleteCourse({ courseId: courseId }, token)

    const result = await fetchInstructorCourses(token)
    if (result) setCourses(result)

    setConfirmationModal(null)
    setLoading(false)
  }

  return (
    <>
      <div className="w-full overflow-x-auto rounded-xl border border-richblack-700 bg-richblack-800 shadow-lg">

        <Table className="w-full">

          {/* Table Head */}
          <Thead>
            <Tr className="grid grid-cols-12 items-center border-b border-richblack-700 px-6 py-4 text-sm uppercase text-richblack-200">

              <Th className="col-span-6 text-left">Courses</Th>
              <Th className="col-span-2 text-left">Duration</Th>
              <Th className="col-span-2 text-left">Price</Th>
              <Th className="col-span-2 text-left">Actions</Th>

            </Tr>
          </Thead>

          <Tbody>

            {courses?.length === 0 ? (

              <Tr>
                <Td className="py-16 text-center text-xl font-semibold text-richblack-200">
                  No courses found
                </Td>
              </Tr>

            ) : (

              courses?.map((course) => (

                <Tr
                  key={course._id}
                  className="grid grid-cols-12 items-center border-b border-richblack-700 px-6 py-6 transition hover:bg-richblack-700/40"
                >

                  {/* Course Info */}
                  <Td className="col-span-6 flex gap-4">

                    <img
                      src={course?.thumbnail}
                      alt={course?.courseName}
                      className="h-[120px] w-[200px] rounded-lg object-cover"
                    />

                    <div className="flex flex-col gap-2">

                      <p className="text-lg font-semibold text-richblack-5">
                        {course.courseName}
                      </p>

                      <p className="text-sm text-richblack-300 max-w-[400px]">

                        {course.courseDescription.split(" ").length >
                        TRUNCATE_LENGTH
                          ? course.courseDescription
                              .split(" ")
                              .slice(0, TRUNCATE_LENGTH)
                              .join(" ") + "..."
                          : course.courseDescription}

                      </p>

                      <p className="text-xs text-richblack-400">
                        Created: {formatDate(course.createdAt)}
                      </p>

                      {course.status === COURSE_STATUS.DRAFT ? (

                        <p className="flex w-fit items-center gap-2 rounded-full bg-richblack-700 px-3 py-1 text-xs font-medium text-pink-100">
                          <HiClock size={14} />
                          Drafted
                        </p>

                      ) : (

                        <p className="flex w-fit items-center gap-2 rounded-full bg-richblack-700 px-3 py-1 text-xs font-medium text-yellow-100">

                          <span className="flex h-3 w-3 items-center justify-center rounded-full bg-yellow-100 text-richblack-700">
                            <FaCheck size={8} />
                          </span>

                          Published

                        </p>

                      )}

                    </div>

                  </Td>

                  {/* Duration */}
                  <Td className="col-span-2 text-sm font-medium text-richblack-100">
                    2hr 30min
                  </Td>

                  {/* Price */}
                  <Td className="col-span-2 text-sm font-semibold text-richblack-5">
                    ₹{course.price}
                  </Td>

                  {/* Actions */}
<Td className="col-span-2 flex items-center gap-3">

  {/* Edit Button */}
  <button
    disabled={loading}
    title="Edit"
    onClick={() => {
      navigate(`/dashboard/edit-course/${course._id}`)
    }}
    className="flex items-center justify-center rounded-lg border border-caribbeangreen-600 bg-caribbeangreen-600/10 p-2 text-caribbeangreen-400 transition-all duration-200 hover:scale-105 hover:bg-caribbeangreen-600 hover:text-white"
  >
    <FiEdit2 size={18} />
  </button>

 <button
  disabled={loading}
  title="Delete"
  onClick={() => {
    setConfirmationModal({
      text1: "Do you want to delete this course?",
      text2:
        "All the data related to this course will be deleted",
      btn1Text: !loading ? "Delete" : "Loading...",
      btn2Text: "Cancel",
      btn1Handler: !loading
        ? () => handleCourseDelete(course._id)
        : () => {},
      btn2Handler: !loading
        ? () => setConfirmationModal(null)
        : () => {},
    })
  }}
  className="flex items-center justify-center rounded-lg border border-red-600 bg-red-600/10 p-2 text-red-400 transition-all duration-200 hover:scale-105 hover:bg-red-600 hover:text-white"
>
  <RiDeleteBin6Line size={18} />
</button>

</Td>

                </Tr>

              ))

            )}

          </Tbody>

        </Table>

      </div>

      {confirmationModal && <ConfirmationModal modalData={confirmationModal} />}
    </>
  )
}