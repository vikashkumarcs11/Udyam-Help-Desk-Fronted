import {  NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { IoMdContact } from "react-icons/io";

import logo from "../../assets/UDYAMLOGO.jpeg"
import { FaSignOutAlt } from "react-icons/fa";

import AdminFooter from "./AdminFooter";
import { useState } from "react";

const Sidebar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState()

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-3 my-2  rounded-lg  transition-colors duration-200
    ${isActive ? "bg-red-600  font-semibold shadow-md " : "text-gray-300  hover:bg-red-500 hover:text-white"}`;

  const handleClick = () => {
    if (user) {
      logout();
      navigate("/sign-in");
    } else {
      navigate("/sign-in");
    }
  };



  return (
    <>
      <div className="h-screen w-75 bg-blue-900 text-white flex flex-col shadow-xl  sticky top-0  flex-shrink-0">
        <div className="p-4 flex justify-center items-center gap-4">
          <img
            src={logo}
            alt=""
            className=""
          />

        </div>
        <hr className="mb-3" />

        <nav className="flex-1 px-4   overflow-y-auto">

          <NavLink to="admin_profile" onClick={() => { }} className={linkClass}>
            <IoMdContact className="text-xl" /> Dashboard
          </NavLink>

          <NavLink to="admin_profile" onClick={() => { }} className={linkClass}>
            <IoMdContact className="text-xl" /> Admin Profile
          </NavLink>
        </nav>

        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleClick}
            className="flex items-center justify-center gap-3 px-3 py-3 w-full rounded-lg text-sm bg-red-600 hover:bg-red-700 transition-colors duration-200 text-white font-medium"
          >
            <FaSignOutAlt className="text-lg" />
            {user ? "Logout" : "Login"}
          </button>
        </div>
      </div>

      <AdminFooter />
    </>
  );
};

export default Sidebar;
