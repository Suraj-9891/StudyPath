import React, { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { motion } from "framer-motion"
import { FaFire, FaStar } from "react-icons/fa"
import { MdNewReleases } from "react-icons/md"
import { BiCategory } from "react-icons/bi"

import Footer from "../components/Common/Footer"
import Course_Card from "../components/core/Catalog/Course_Card"
import Course_Slider from "../components/core/Catalog/Course_Slider"
import { apiConnector } from "../services/apiConnector"
import { categories } from "../services/apis"
import { getCatalogPageData } from "../services/operations/pageAndComponntDatas"
import Error from "./Error"

function Catalog() {
  const { loading } = useSelector((state) => state.profile)
  const { catalogName } = useParams()

  const [active, setActive] = useState(1)
  const [catalogPageData, setCatalogPageData] = useState(null)
  const [categoryId, setCategoryId] = useState("")

  useEffect(() => {
    ;(async () => {
      try {
        const res = await apiConnector("GET", categories.CATEGORIES_API)

        const category_id = res?.data?.data?.filter(
          (ct) => ct.name.split(" ").join("-").toLowerCase() === catalogName
        )[0]._id

        setCategoryId(category_id)
      } catch (error) {
        console.log("Could not fetch Categories.", error)
      }
    })()
  }, [catalogName])

  useEffect(() => {
    if (categoryId) {
      ;(async () => {
        try {
          const res = await getCatalogPageData(categoryId)
          setCatalogPageData(res)
        } catch (error) {
          console.log(error)
        }
      })()
    }
  }, [categoryId])

  if (loading || !catalogPageData) {
    return (
      <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
        <div className="spinner"></div>
      </div>
    )
  }

  if (!loading && !catalogPageData.success) {
    return <Error />
  }

  return (
    <>
      {/* HERO SECTION */}
      <div className="bg-gradient-to-b from-richblack-900 via-richblack-800 to-richblack-900 px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex min-h-[240px] md:min-h-[280px] w-full max-w-[90%] lg:max-w-maxContent flex-col justify-center gap-5"
        >

          <p className="text-sm text-richblack-300 flex items-center gap-2">
            <BiCategory />
            {`Home / Catalog / `}
            <span className="text-yellow-25 font-semibold">
              {catalogPageData?.data?.selectedCategory?.name}
            </span>
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-richblack-5">
            {catalogPageData?.data?.selectedCategory?.name}
          </h1>

          <p className="text-base md:text-lg max-w-[850px] text-richblack-200">
            {catalogPageData?.data?.selectedCategory?.description}
          </p>

        </motion.div>
      </div>

      {/* SECTION 1 */}
      <div className="mx-auto w-full max-w-[90%] lg:max-w-maxContent py-12">

        <div className="flex items-center gap-3 text-2xl font-semibold text-richblack-5">
          <FaFire className="text-yellow-50" />
          Courses to get you started
        </div>

        {/* Tabs */}
        <div className="my-6 flex gap-6 border-b border-richblack-700">

          <button
            className={`pb-3 flex items-center gap-2 transition-all
            ${
              active === 1
                ? "text-yellow-50 border-b-2 border-yellow-50"
                : "text-richblack-200"
            }`}
            onClick={() => setActive(1)}
          >
            <FaStar />
            Most Popular
          </button>

          <button
            className={`pb-3 flex items-center gap-2 transition-all
            ${
              active === 2
                ? "text-yellow-50 border-b-2 border-yellow-50"
                : "text-richblack-200"
            }`}
            onClick={() => setActive(2)}
          >
            <MdNewReleases />
            New
          </button>

        </div>

        <Course_Slider
          Courses={catalogPageData?.data?.selectedCategory?.courses}
        />

      </div>

      {/* SECTION 2 */}
      <div className="mx-auto w-full max-w-[90%] lg:max-w-maxContent py-12">

        <div className="flex items-center gap-3 text-2xl font-semibold text-richblack-5">
          <FaStar className="text-yellow-50" />
          Top courses in {catalogPageData?.data?.differentCategory?.name}
        </div>

        <div className="py-8">
          <Course_Slider
            Courses={catalogPageData?.data?.differentCategory?.courses}
          />
        </div>

      </div>

      {/* SECTION 3 */}
      <div className="mx-auto w-full max-w-[90%] lg:max-w-maxContent py-12">

        <div className="flex items-center gap-3 text-2xl font-semibold text-richblack-5">
          <FaFire className="text-yellow-50" />
          Frequently Bought
        </div>

        <div className="py-8">

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-8">

            {catalogPageData?.data?.mostSellingCourses
              ?.slice(0, 4)
              .map((course, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.2 }}
                >
                  <Course_Card
                    course={course}
                    Height={"h-[400px]"}
                  />
                </motion.div>
              ))}

          </div>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default Catalog