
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
import AdminLayout from '../layout/AdminLayout';
import AdminProfile from '../Admin/AdminProfile';
import EditProfile from '../Admin/EditProfile'
import ChangePasswaord from '../Admin/ChangePassword'
import UploadImage from '../Admin/Galley/AllPhoto';
import UserLayout from '../layout/UserLayout'
import AdminSign from '../Admin/AdminSign';
import NoticeList from '../Admin/NoticeList'
import AddNewNotice from '../Admin/AddNewNotice';
import UpdateNoticeBoard from '../Admin/UpdateNoticeBoard';

import ClassList from '../Admin/ClassList';
import OnlineClasses from '../MixComponents/OnlineClasses';
import AdminProtectedRoute from './AdminProtectedRoute';
const Router = () => {
    return (
        <> 
            <Routes>
                <Route path="/" element={<UserLayout />}>
                    <Route index element={<HomePage />} />
                    <Route path="/about-university" element={<AboutUniversity />} />
                    <Route path="/contact-university" element={<ContactUsUniversity />} />
                    <Route path="/faqs" element={<FAQs />} />
                    <Route path="/privacy-policy-university" element={<PrivacyPolicyUniversity />} />
                    <Route path="leadship-gorvernance" element={<LeadshipGovernance />} />
                    <Route path="/gallery/photos" element={<Gallery />} />
                    <Route path="/notice-board" element={<NoticeBoard />} />
                    <Route path='/Online-Classes' element={<OnlineClasses/>}/>
                </Route>




                <Route path="/admin/sign-in" element={<AdminSign />} />
                <Route path='admin' element={<AdminProtectedRoute> <AdminLayout /> </AdminProtectedRoute>}>
                    <Route path='notice-list' element={<NoticeList />} />
                    <Route path='add-notice-management' element={<AddNewNotice />} />
                    <Route path='admin_profile' element={<AdminProfile />} />
                    <Route path='update-notice/:noticeId' element={<UpdateNoticeBoard />} />
                    <Route path='EditProfile' element={<EditProfile />} />
                    <Route path='ChangePassword' element={<ChangePasswaord />} />
                    <Route path='upload-photo' element={<UploadImage />} />
                   
                    <Route path='all-class-list' element={<ClassList/>}/>

                </Route>

                <Route path='*' element={<h1 className='text-center mt-20 text-3xl font-bold'>404! Page Not Found</h1>} />

            </Routes>

        </>
    )
}

export default Router
