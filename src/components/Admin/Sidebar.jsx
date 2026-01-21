
import { Link, Navigate, NavLink } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { IoMdContact } from "react-icons/io";
import { FaBullhorn } from "react-icons/fa";
import { MdAnnouncement } from "react-icons/md";
import { IoNotificationsOutline } from "react-icons/io5";

import { FaTachometerAlt, FaUsers, FaBox, FaShoppingCart, FaSignOutAlt, FaChartBar, FaWrench } from 'react-icons/fa';

import { useEffect } from 'react';
import AdminFooter from './AdminFooter';



const Sidebar = () => {

    const navigate = useNavigate();
    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-3 py-3 my-2  rounded-lg  transition-colors duration-200
    ${isActive ? 'bg-red-600  font-semibold shadow-md ' : 'text-gray-300  hover:bg-red-500 hover:text-white'}`;

    const handleClick = () => {
        if (user) {
            logout();
            navigate("/admin");
        } else {
            navigate("/admin");
        }
    };


    return (

        <>

            <div className="h-screen w-70 bg-blue-900 text-white flex flex-col shadow-xl sticky top-0  flex-shrink-0">
                <div className="p-4 flex justify-center items-center gap-4">
                    <img src='' alt="" className='border border-amber-600 h-25 w-25 rounded-full' />
                    <div>
                        <h2 className=" font-extrabold text-red-600 text-4xl">ANARYA</h2>
                        <p className="text-xs md:text-xl  mt-1">Open University</p>
                        {/* <p className='text-xl font-bold mt-2'>{user?.fullName}</p> */}

                    </div>

                </div>
                <hr className='mb-3' />

                <nav className="flex-1 px-4   overflow-y-auto">
                    <NavLink to="admin_profile" onClick={() => {
                    }} className={linkClass}>
                        <IoMdContact className='text-xl' /> Admin Profile
                    </NavLink>

                    <NavLink to="notice-management" onClick={() => {
                    }} className={linkClass}>
                        <IoMdContact className='text-xl' /> Notice Management
                    </NavLink>


                    <NavLink to="upload-photo" onClick={() => {
                    }} className={linkClass}>
                        <MdAnnouncement className='text-xl' /> Upload Image
                    </NavLink>
                </nav>

                <div className="p-4 border-t border-gray-700">
                    <button onClick={handleClick} className="flex items-center justify-center gap-3 px-3 py-3 w-full rounded-lg text-sm bg-red-600 hover:bg-red-700 transition-colors duration-200 text-white font-medium">
                        <FaSignOutAlt className="text-lg" />
                        {/* {user ? "Logout" : "Login"} */}
                    </button>
                </div>



            </div>


            <AdminFooter />

        </>

    );
};

export default Sidebar;