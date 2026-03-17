import { useState } from "react"
import { Chart, registerables } from "chart.js"
import { Pie } from "react-chartjs-2"

import { FaUsers, FaRupeeSign, FaChartPie } from "react-icons/fa"
import { motion } from "framer-motion"

Chart.register(...registerables)

export default function InstructorChart({ courses }) {

  const [currChart, setCurrChart] = useState("students")

  const generateRandomColors = (numColors) => {
    const colors = []
    for (let i = 0; i < numColors; i++) {
      const color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(
        Math.random() * 256
      )}, ${Math.floor(Math.random() * 256)})`
      colors.push(color)
    }
    return colors
  }

  const chartDataStudents = {
    labels: courses.map((course) => course.courseName),
    datasets: [
      {
        data: courses.map((course) => course.totalStudentsEnrolled),
        backgroundColor: generateRandomColors(courses.length),
        borderWidth: 0,
      },
    ],
  }

  const chartIncomeData = {
    labels: courses.map((course) => course.courseName),
    datasets: [
      {
        data: courses.map((course) => course.totalAmountGenerated),
        backgroundColor: generateRandomColors(courses.length),
        borderWidth: 0,
      },
    ],
  }

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#E5E7EB",
        },
      },
    },
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-1 flex-col gap-6 rounded-2xl border border-richblack-700 bg-gradient-to-br from-richblack-800 to-richblack-900 p-6 shadow-xl"
    >

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">

        <div className="flex items-center gap-3">
          <FaChartPie className="text-yellow-50 text-xl" />
          <h2 className="text-xl md:text-2xl font-bold text-richblack-5">
            Instructor Analytics
          </h2>
        </div>

        {/* Toggle Buttons */}
        <div className="flex items-center gap-2 bg-richblack-700 rounded-xl p-1">

          <button
            onClick={() => setCurrChart("students")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200
            ${
              currChart === "students"
                ? "bg-yellow-50 text-richblack-900 shadow"
                : "text-richblack-100 hover:bg-richblack-600"
            }`}
          >
            <FaUsers />
            Students
          </button>

          <button
            onClick={() => setCurrChart("income")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200
            ${
              currChart === "income"
                ? "bg-yellow-50 text-richblack-900 shadow"
                : "text-richblack-100 hover:bg-richblack-600"
            }`}
          >
            <FaRupeeSign />
            Income
          </button>

        </div>

      </div>

      {/* Chart Container */}
      <div className="relative w-full h-[280px] sm:h-[320px] md:h-[380px] lg:h-[420px]">

        <Pie
          data={currChart === "students" ? chartDataStudents : chartIncomeData}
          options={options}
        />

      </div>

    </motion.div>
  )
}