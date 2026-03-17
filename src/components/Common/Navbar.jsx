import { useEffect, useState } from "react"
import { AiOutlineMenu, AiOutlineShoppingCart } from "react-icons/ai"
import { BsChevronDown } from "react-icons/bs"
import { FiLogIn, FiUserPlus } from "react-icons/fi"
import { useSelector } from "react-redux"
import { Link, matchPath, useLocation } from "react-router-dom"

import logo from "../../assets/Logo/STUDY_PATH_2026.png"
import { NavbarLinks } from "../../data/navbar-links"
import { apiConnector } from "../../services/apiConnector"
import { categories } from "../../services/apis"
import { ACCOUNT_TYPE } from "../../utils/constants"
import ProfileDropdown from "../core/Auth/ProfileDropdown"

import { FaSignInAlt, FaUserPlus } from "react-icons/fa"; // React Icons import
// React Icons

function Navbar() {
  const { token } = useSelector((state) => state.auth)
  const { user } = useSelector((state) => state.profile)
  const { totalItems } = useSelector((state) => state.cart)
  const location = useLocation()

  const [subLinks, setSubLinks] = useState([])
  const [loading, setLoading] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleMobileLinkClick = () => {
  setIsMobileMenuOpen(false);
};

  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true)
      try {
        const res = await apiConnector("GET", categories.CATEGORIES_API)
        setSubLinks(res?.data?.data || [])
      } catch (error) {
        console.log("Could not fetch Categories.", error)
        setSubLinks([])
      }
      setLoading(false)
    }
    fetchCategories()
  }, [])

  const matchRoute = (route) => matchPath({ path: route }, location.pathname)

  return (
   <div
  className={`flex h-14 items-center justify-center border-b-[1px] border-b-richblack-700 ${
    location.pathname !== "/" ? "bg-richblack-800" : ""
  } transition-all duration-200`}
>
  <div className="flex w-11/12 max-w-maxContent items-center justify-between">
    
    {/* Logo + Text Container */}
    <Link to="/" className="flex items-center gap-3 group">
      
      {/* Modern Logo Container with Animated Border */}
      <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 rounded-xl p-[2px] hover:scale-105 transition-transform duration-300">
        <div className="w-full h-full bg-richblack-900 dark:bg-richblack-800 rounded-lg flex items-center justify-center overflow-hidden border-2 border-transparent group-hover:border-yellow-400 transition-all duration-300">
          <img
            src={logo}
            alt="Logo"
            className="object-contain w-full h-full"
            loading="lazy"
          />
        </div>
      </div>

      {/* Styled StudyPath Text */}
      <span className="text-xl font-bold text-white dark:text-yellow-400 tracking-wide hover:text-yellow-300 transition-colors duration-300">
        StudyPath
      </span>
      
    </Link>


        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex gap-x-6 text-richblack-25">
            {NavbarLinks?.map((link, index) => (
              <li key={index}>
                {link.title === "Catalog" ? (
                  <div
                    className={`group relative flex cursor-pointer items-center gap-1 ${
                      matchRoute("/catalog/:catalogName")
                        ? "text-yellow-25"
                        : "text-richblack-25"
                    }`}
                  >
                    <p>{link.title}</p>
                    <BsChevronDown />

                    {/* Dropdown */}
                    <div className="invisible absolute left-[50%] top-[50%] z-[1000] flex w-[200px] translate-x-[-50%] translate-y-[3em] flex-col rounded-lg bg-richblack-5 p-4 text-richblack-900 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-[1.65em] group-hover:opacity-100 lg:w-[300px]">
                      <div className="absolute left-[50%] top-0 -z-10 h-6 w-6 translate-x-[80%] translate-y-[-40%] rotate-45 select-none rounded bg-richblack-5"></div>
                      {loading ? (
                        <p className="text-center">Loading...</p>
                      ) : subLinks && subLinks.length > 0 ? (
                        <>
                          {subLinks
                            ?.filter(
                              (subLink) =>
                                subLink?.courses && subLink?.courses?.length > 0
                            )
                            ?.map((subLink, i) => (
                              <Link
                                key={i}
                                to={`/catalog/${subLink?.name
                                  ?.split(" ")
                                  ?.join("-")
                                  ?.toLowerCase()}`}
                                className="rounded-lg bg-transparent py-4 pl-4 hover:bg-richblack-50"
                              >
                                <p>{subLink?.name}</p>
                              </Link>
                            ))}
                        </>
                      ) : (
                        <p className="text-center">No Courses Found</p>
                      )}
                    </div>
                  </div>
                ) : (
                  <Link to={link?.path}
                  onClick={handleMobileLinkClick}
                  >
                    <p
                      className={`${
                        matchRoute(link?.path)
                          ? "text-yellow-25"
                          : "text-richblack-25"
                      }`}
                    >
                      {link.title}
                    </p>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Login / Signup / Dashboard */}
        <div className="hidden items-center gap-x-4 md:flex">
          {user && user?.accountType !== ACCOUNT_TYPE.INSTRUCTOR && (
            <Link to="/dashboard/cart" className="relative" >
              <AiOutlineShoppingCart className="text-2xl text-richblack-100" />
              {totalItems > 0 && (
                <span className="absolute -bottom-2 -right-2 grid h-5 w-5 place-items-center overflow-hidden rounded-full bg-richblack-600 text-center text-xs font-bold text-yellow-100">
                  {totalItems}
                </span>
              )}
            </Link>
          )}
          {token === null && (
         <>
  {/* Login Button */}
  <Link to="/login">
    <button
      className="flex w-full transform items-center justify-center gap-2 rounded-lg border 
      border-richblack-700 bg-gradient-to-r from-richblack-900 to-richblack-700 px-4 py-2 font-semibold text-richblack-50
      shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-richblack-600 hover:to-richblack-500 hover:shadow-2xl"
    >
      <FaSignInAlt className="text-richblack-50" /> {/* Icon */}
      Log in
    </button>
  </Link>

  {/* Sign Up Button */}
  <Link to="/signup">
    <button
      className="flex w-full transform items-center justify-center gap-2 rounded-lg border 
      border-yellow-600 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 px-4 py-2 font-semibold text-richblack-900
      shadow-lg transition-all duration-300 hover:scale-105 hover:from-yellow-400 hover:via-yellow-300 hover:to-yellow-200 hover:shadow-2xl"
    >
      <FaUserPlus className="text-richblack-900" /> {/* Icon */}
      Sign up
    </button>
  </Link>
</>
          )}
          {token !== null && <ProfileDropdown />}
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="mr-4 md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <AiOutlineMenu fontSize={24} fill="#AFB2BF" />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute left-0 top-14 z-50 w-full bg-richblack-900 text-richblack-25 shadow-lg md:hidden">
          <ul className="flex flex-col gap-4 p-4">
            {NavbarLinks?.map((link, index) => (
              <li key={index}>
                {link.title === "Catalog" ? (
                  <div className="flex flex-col gap-2">
                    <p className="flex cursor-pointer items-center justify-between">
                      {link.title} <BsChevronDown />
                    </p>
                    {loading ? (
                      <p>Loading...</p>
                    ) : (
                      subLinks?.map((subLink, i) => (
                        <Link
                          key={i}
                          to={`/catalog/${subLink?.name
                            ?.split(" ")
                            ?.join("-")
                            ?.toLowerCase()}`}
                          className="py-2 pl-4"
                            onClick={handleMobileLinkClick} // <-- CLOSE MENU
                        >
                          {subLink?.name}
                        </Link>
                      ))
                    )}
                  </div>
                ) : (
                  <Link to={link?.path}>{link.title}</Link>
                )}
              </li>
            ))}

            {/* Mobile Login / Signup / Dashboard / Cart */}
            <div className="mt-4 flex flex-col gap-2 border-t border-richblack-700 pt-4">
              {user && user?.accountType !== ACCOUNT_TYPE.INSTRUCTOR && (
                <Link to="/dashboard/cart" className="relative" onClick={handleMobileLinkClick}>
                  <div className="flex items-center gap-2">
                    <AiOutlineShoppingCart className="text-2xl text-richblack-100" />
                    <span>Cart {totalItems > 0 && `(${totalItems})`}</span>
                  </div>
                </Link>
              )}
              {token === null && (
                <div className="flex flex-col gap-4">
                  {/* Login Button */}
                  <Link to="/login" onClick={handleMobileLinkClick}>
                    <button
                      className="flex w-full transform items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#1DA1F2] via-[#0d8ddb] to-[#0a6fa0] 
          px-5 py-3 font-semibold text-white 
          shadow-lg transition-all duration-300 hover:scale-105 hover:from-[#0a6fa0] hover:via-[#0d8ddb] hover:to-[#1DA1F2] hover:shadow-xl"
                    >
                      <FiLogIn className="text-xl" />
                      Log in
                    </button>
                  </Link>

                  {/* Sign Up Button */}
                  <Link to="/signup" onClick={handleMobileLinkClick}>
                    <button
                      className="flex w-full transform items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FF7F50] via-[#FF6347] to-[#FF4500] 
          px-5 py-3 font-semibold text-white 
          shadow-lg transition-all duration-300 hover:scale-105 hover:from-[#FF4500] hover:via-[#FF6347] hover:to-[#FF7F50] hover:shadow-xl"
                    >
                      <FiUserPlus className="text-xl" />
                      Sign up
                    </button>
                  </Link>
                </div>
              )}
              {token !== null && <ProfileDropdown />}
            </div>
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navbar
