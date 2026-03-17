import { useState } from "react"
import { VscSignOut, VscMenu, VscClose } from "react-icons/vsc"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

import { sidebarLinks } from "../../../data/dashboard-links"
import { logout } from "../../../services/operations/authAPI"
import ConfirmationModal from "../../Common/ConfirmationModal"
import SidebarLink from "./SidebarLink"

export default function Sidebar() {
  const { user, loading: profileLoading } = useSelector(
    (state) => state.profile
  )
  const { loading: authLoading } = useSelector((state) => state.auth)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [confirmationModal, setConfirmationModal] = useState(null)
  const [openSidebar, setOpenSidebar] = useState(false)

  if (profileLoading || authLoading) {
    return (
      <div className="grid h-[calc(100vh-3.5rem)] w-[70px] md:w-[220px] items-center border-r border-richblack-700 bg-richblack-800">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden p-3 border-b border-richblack-700 bg-richblack-800">
        <button
          onClick={() => setOpenSidebar(true)}
          className="text-richblack-5 text-2xl"
        >
          <VscMenu />
        </button>
      </div>

      {/* Overlay */}
      {openSidebar && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setOpenSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:static top-[3.5rem] left-0 z-40
        h-[calc(100vh-3.5rem)]
        w-[70px] md:w-[220px]
        border-r border-richblack-700
        bg-richblack-800
        py-6
        transform transition-transform duration-300
        ${openSidebar ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >

        {/* Close Button */}
        <div className="flex justify-end px-3 mb-4 md:hidden">
          <button
            onClick={() => setOpenSidebar(false)}
            className="text-2xl text-richblack-5"
          >
            <VscClose />
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col items-center md:items-stretch">
          {sidebarLinks.map((link) => {
            if (link.type && user?.accountType !== link.type) return null

            return (
              <SidebarLink
                key={link.id}
                link={link}
                iconName={link.icon}
                mobileView={true}
              />
            )
          })}
        </div>

        <div className="mx-auto mt-6 mb-6 h-[1px] w-10/12 bg-richblack-700" />

        {/* Settings + Logout */}
        <div className="flex flex-col items-center md:items-stretch">

          <SidebarLink
            link={{ name: "Settings", path: "/dashboard/settings" }}
            iconName="VscSettingsGear"
            mobileView={true}
          />

          <button
            onClick={() =>
              setConfirmationModal({
                text1: "Are you sure?",
                text2: "You will be logged out of your account.",
                btn1Text: "Logout",
                btn2Text: "Cancel",
                btn1Handler: () => dispatch(logout(navigate)),
                btn2Handler: () => setConfirmationModal(null),
              })
            }
            className="flex items-center justify-center md:justify-start px-3 md:px-8 py-2 text-richblack-300"
          >
            <VscSignOut className="text-lg" />

            <span className="hidden md:inline ml-2 text-sm font-medium">
              Logout
            </span>
          </button>

        </div>
      </div>

      {confirmationModal && <ConfirmationModal modalData={confirmationModal} />}
    </>
  )
}