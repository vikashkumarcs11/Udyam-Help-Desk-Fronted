
import React from 'react'
import { Routes, Route } from "react-router-dom";

import AdminLayout from '../layout/AdminLayout';
import AdminProfile from '../Admin/AdminProfile';
import EditProfile from '../Admin/EditProfile'
import ChangePasswaord from '../Admin/ChangePassword'


import AdminSign from '../Admin/AdminSign';
import Signup from '../Admin/Signup';



const Router = () => {
    return (
        <>
            <Routes>




                <Route path="/sign-in" element={<AdminSign />} />
                <Route path='/sign-up' element={<Signup />} />
                <Route path='admin' element={<AdminLayout />}>
                    <Route path='admin_profile' element={<AdminProfile />} />
                    <Route path='EditProfile' element={<EditProfile />} />
                    <Route path='ChangePassword' element={<ChangePasswaord />} />
                </Route>
                <Route path='*' element={<h1 className='text-center mt-20 text-3xl font-bold'>404! Page Not Found</h1>} />
            </Routes>

        </>
    )
}

export default Router
