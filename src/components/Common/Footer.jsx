import React from "react"
// Icons
import {
  FaFacebook,
  FaGoogle,
  FaHeart,
  FaStar,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa"
import { Link } from "react-router-dom"

// Images
import Logo from "../../assets/Logo/STUDY_PATH_2026.png"
import { FooterLink2 } from "../../data/footer-links"

const BottomFooter = ["Privacy Policy", "Cookie Policy", "Terms"]
const Resources = [
  "Articles",
  "Blog",
  "Chart Sheet",
  "Code challenges",
  "Docs",
  "Projects",
  "Videos",
  "Workspaces",
]
const Plans = ["Paid memberships", "For students", "Business solutions"]
const Community = ["Forums", "Chapters", "Events"]

const Footer = () => {
  return (
    <div className="bg-richblack-800">
      <div className="relative mx-auto flex w-11/12 max-w-maxContent items-center justify-between gap-8 py-14 leading-6 text-richblack-400 lg:flex-row">
        <div className="flex w-[100%] flex-col border-b border-richblack-700 pb-5 lg:flex-row">
          {/* Section 1 */}
          <div className="flex flex-row flex-wrap justify-between gap-3 pl-3 lg:w-[50%] lg:border-r lg:border-richblack-700 lg:pr-5">
            <div className="mb-7 flex w-[30%] flex-col gap-3 lg:w-[30%] lg:pl-0">
              <div className="group relative h-32 w-32 lg:h-40 lg:w-40">
                {/* Rotating border */}
                <div className="absolute inset-0 animate-spin rounded-full">
                  <div className="border-b-purple-500 h-full w-full rounded-full border-4 border-l-yellow-400 border-r-pink-500 border-t-yellow-400"></div>
                </div>

                {/* Inner circle to mask border */}
                <div className="absolute inset-1 flex items-center justify-center rounded-full bg-richblack-900">
                  <img
                    src={Logo}
                    alt="Logo"
                    className="h-full w-full rounded-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
              <h1 className="text-[16px] font-semibold text-richblack-50">
                Company
              </h1>
              <div className="flex flex-col gap-2">
                {["About", "Careers", "Affiliates"].map((ele, i) => {
                  return (
                    <div
                      key={i}
                      className="cursor-pointer text-[14px] transition-all duration-200 hover:text-richblack-50"
                    >
                      <Link to={ele.toLowerCase()}>{ele}</Link>
                    </div>
                  )
                })}
              </div>
                <div className="flex gap-3 text-lg">
  {/* Facebook */}
  <a
    href="https://facebook.com"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center p-2 rounded-lg border border-blue-600 
    bg-blue-600/10 text-blue-500 
    transition-all duration-200 hover:scale-105 
    hover:bg-blue-600 hover:text-white hover:shadow-lg"
  >
    <FaFacebook />
  </a>

  {/* Google */}
  <a
    href="https://google.com"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center p-2 rounded-lg border border-red-600 
    bg-red-600/10 text-red-500 
    transition-all duration-200 hover:scale-105 
    hover:bg-red-600 hover:text-white hover:shadow-lg"
  >
    <FaGoogle />
  </a>

  {/* Twitter */}
  <a
    href="https://twitter.com"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center p-2 rounded-lg border border-sky-500 
    bg-sky-500/10 text-sky-400 
    transition-all duration-200 hover:scale-105 
    hover:bg-sky-500 hover:text-white hover:shadow-lg"
  >
    <FaTwitter />
  </a>

  {/* YouTube */}
  <a
    href="https://youtube.com"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center p-2 rounded-lg border border-red-700 
    bg-red-700/10 text-red-600 
    transition-all duration-200 hover:scale-105 
    hover:bg-red-700 hover:text-white hover:shadow-lg"
  >
    <FaYoutube />
  </a>
</div>
              <div></div>
            </div>

            <div className="mb-7 w-[48%] lg:w-[30%] lg:pl-0">
              <h1 className="text-[16px] font-semibold text-richblack-50">
                Resources
              </h1>

              <div className="mt-2 flex flex-col gap-2">
                {Resources.map((ele, index) => {
                  return (
                    <div
                      key={index}
                      className="cursor-pointer text-[14px] transition-all duration-200 hover:text-richblack-50"
                    >
                      <Link to={ele.split(" ").join("-").toLowerCase()}>
                        {ele}
                      </Link>
                    </div>
                  )
                })}
              </div>

              <h1 className="mt-7 text-[16px] font-semibold text-richblack-50">
                Support
              </h1>
              <div className="mt-2 cursor-pointer text-[14px] transition-all duration-200 hover:text-richblack-50">
                <Link to={"/help-center"}>Help Center</Link>
              </div>
            </div>

            <div className="mb-7 w-[48%] lg:w-[30%] lg:pl-0">
              <h1 className="text-[16px] font-semibold text-richblack-50">
                Plans
              </h1>

              <div className="mt-2 flex flex-col gap-2">
                {Plans.map((ele, index) => {
                  return (
                    <div
                      key={index}
                      className="cursor-pointer text-[14px] transition-all duration-200 hover:text-richblack-50"
                    >
                      <Link to={ele.split(" ").join("-").toLowerCase()}>
                        {ele}
                      </Link>
                    </div>
                  )
                })}
              </div>
              <h1 className="mt-7 text-[16px] font-semibold text-richblack-50">
                Community
              </h1>

              <div className="mt-2 flex flex-col gap-2">
                {Community.map((ele, index) => {
                  return (
                    <div
                      key={index}
                      className="cursor-pointer text-[14px] transition-all duration-200 hover:text-richblack-50"
                    >
                      <Link to={ele.split(" ").join("-").toLowerCase()}>
                        {ele}
                      </Link>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="flex flex-row flex-wrap justify-between gap-3 pl-3 lg:w-[50%] lg:pl-5">
            {FooterLink2.map((ele, i) => {
              return (
                <div key={i} className="mb-7 w-[48%] lg:w-[30%] lg:pl-0">
                  <h1 className="text-[16px] font-semibold text-richblack-50">
                    {ele.title}
                  </h1>
                  <div className="mt-2 flex flex-col gap-2">
                    {ele.links.map((link, index) => {
                      return (
                        <div
                          key={index}
                          className="cursor-pointer text-[14px] transition-all duration-200 hover:text-richblack-50"
                        >
                          <Link to={link.link}>{link.title}</Link>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-11/12 max-w-maxContent flex-row items-center justify-between pb-14  text-sm text-richblack-400">
        {/* Section 1 */}
        <div className="flex w-full flex-col items-center justify-between gap-3 lg:flex-row lg:items-start">
          <div className="flex flex-row">
            {BottomFooter.map((ele, i) => {
              return (
                <div
                  key={i}
                  className={` ${
                    BottomFooter.length - 1 === i
                      ? ""
                      : "cursor-pointer border-r border-richblack-700 transition-all duration-200 hover:text-richblack-50"
                  } px-3 `}
                >
                  <Link to={ele.split(" ").join("-").toLocaleLowerCase()}>
                    {ele}
                  </Link>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col items-center justify-center gap-1 text-center text-richblack-200 md:flex-row md:gap-2">
            {/* Icon before text */}
            <FaStar className="mx-1 animate-spin text-yellow-400" />
            Made with{" "}
            <FaHeart className="mx-1 inline animate-pulse text-pink-500" />
            <a
              href="https://suraj-9891.github.io/Suraj_Portfolio_web_2025/"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-1 text-yellow-400 underline transition-colors duration-300 hover:text-yellow-300"
            >
              Mr.Suraj
            </a>
            © 2026 StudyPath
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
