
import React from 'react'
import { Routes, Route } from "react-router-dom";
import HomePage from '../../HomePage'
import AboutUniversity from '../MixComponents/AboutUniversity';
import ContactUsUniversity from '../footer/ContactUsUniversity';
import FAQs from '../footer/FAQs'
import PrivacyPolicyUniversity from '../footer/PrivacyPolicyUniversity';
import Gallery from '../MixComponents/Gallery';
import NoticeBoard from '../MixComponents/NoticeBoard';
import LeadshipGovernance from '../MixComponents/LeadershipGovernance'
import Sidebar from '../Admin/Sidebar';
import AdminLayout from '../layout/AdminLayout';
import AdminProfile from '../Admin/AdminProfile';
import EditProfile from '../Admin/EditProfile'
import ChangePasswaord from '../Admin/ChangePassword'
import NoticeManagement from '../Admin/NoticeManagement';
import UploadImage from '../Admin/UploadImage';
const Router = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about-university" element={<AboutUniversity />} />
                <Route path="/contact-university" element={<ContactUsUniversity />} />
                <Route path="/faqs" element={<FAQs />} />
                <Route path="/privacy-policy-university" element={<PrivacyPolicyUniversity />} />
                <Route path="leadship-gorvernance" element={<LeadshipGovernance />} />
                <Route path="/gallery/photos" element={<Gallery />} />
                <Route path="/notice-board" element={<NoticeBoard />} />




                <Route path='/admin' element={<Sidebar />} />
                <Route path='admin' element={<AdminLayout />}>


                    <Route path='admin_profile' element={<AdminProfile />} />
                    <Route path='EditProfile' element={<EditProfile />} />
                    <Route path='ChangePassword' element={<ChangePasswaord />} />
                    <Route path='notice-management' element={<NoticeManagement />} />
                    <Route path='upload-photo' element={<UploadImage />} />
                </Route>

                <Route path='*' element={<h1 className='text-center mt-20 text-3xl font-bold'>404! Page Not Found</h1>} />

            </Routes>

        </>
    )
}

export default Router
