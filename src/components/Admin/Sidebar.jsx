
import { Link, Navigate, NavLink } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { IoMdContact } from "react-icons/io";

import { MdAnnouncement } from "react-icons/md";

import { FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../Context/AuthContext';
import AdminFooter from './AdminFooter';
import { useEffect, useEffectEvent } from 'react';



const Sidebar = () => {

    const navigate = useNavigate();
    const { user, setUser, logout, token } = useAuth();

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-3 py-3 my-2  rounded-lg  transition-colors duration-200
    ${isActive ? 'bg-red-600  font-semibold shadow-md ' : 'text-gray-300  hover:bg-red-500 hover:text-white'}`;

    const handleClick = () => {
        if (user) {
            logout();
            navigate("/admin/sign-in");
        } else {
            navigate("/admin/sign-in");
        }
    };

    useEffect(() => {

        const fetchProfile = async () => {
            try {
                const activeToken = token || localStorage.getItem("userToken");
                if (!activeToken) return;
                const res = await api.get("auth/my-account", {

                    Headers: {
                        Authorization: `Bearer ${activeToken}`,
                    },
                });
                const userData = res.data?.responseBody || res.data;
                Set(userData)
                localStorage.setItem("user", JSON.stringify(userData));

            } catch (err) {
                console.error("Profile fetch failed", err);
            }

        }
        if (!user) {
            fetchProfile();
        }
    }, [token, user, setUser])


    return (

        <>

            <div className="h-screen w-70 bg-blue-900 text-white flex flex-col shadow-xl sticky top-0  flex-shrink-0">
                <div className="p-4 flex justify-center items-center gap-4">
                    <img src={user?.profilePhotoPath} alt="" className='border border-amber-600 h-25 w-25 rounded-full' />
                    <div>
                        <h2 className=" font-extrabold text-red-600 text-4xl">ANARYA</h2>
                        <p className="text-xs md:text-xl  mt-1">Open University</p>


                    </div>

                </div>
                <hr className='mb-3' />

                <nav className="flex-1 px-4   overflow-y-auto">
                    <NavLink to="notice-list" onClick={() => {
                    }} className={linkClass}>
                        <IoMdContact className='text-xl' /> Notice Management
                    </NavLink>


                    <NavLink to="all-class-list" onClick={() => {
                    }} className={linkClass}>
                        <MdAnnouncement className='text-xl' /> Class Management
                    </NavLink>



                    <NavLink to="upload-photo" onClick={() => {
                    }} className={linkClass}>
                        <MdAnnouncement className='text-xl' /> Upload Image
                    </NavLink>

                    <NavLink to="admin_profile" onClick={() => {
                    }} className={linkClass}>
                        <IoMdContact className='text-xl' /> Admin Profile
                    </NavLink>




                </nav>

                <div className="p-4 border-t border-gray-700">
                    <button onClick={handleClick} className="flex items-center justify-center gap-3 px-3 py-3 w-full rounded-lg text-sm bg-red-600 hover:bg-red-700 transition-colors duration-200 text-white font-medium">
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