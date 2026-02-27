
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
import AdmissionFormCertificate from '../admission Form/AdmissionFormCertificate';
import AllBlogsList from '../blogs/AllBlogsList';
import LatestNews from '../MixComponents/LatestNews';
import NodalCentre from '../MixComponents/NodalCentre';
import StudentCorner from '../MixComponents/StudentCorner';
import CertificateCourse from '../ExploreCourses/CertificateCourse'
import DiplomaCouser from '../ExploreCourses/DiplomaCouser';
import BlogAdmin from '../Admin/BlogAdmin'
import PostGraduateCourse from '../ExploreCourses/PostgraduateDegreesCourse';
import MedicalDegreesCourse from '../ExploreCourses/MedicalDegreesCourse';
import UndergraduateDegreesCourse from '../ExploreCourses/UndergraduateDegreesCourse';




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
                    <Route path="/leadership-governance" element={<LeadshipGovernance />} />

                    <Route path="/gallery/photos" element={<Gallery />} />
                    <Route path="/notice-board" element={<NoticeBoard />} />
                    <Route path='/Online-Classes' element={<OnlineClasses />} />
                    <Route path='/Admission-form-certificate' element={<AdmissionFormCertificate />} />
                    <Route path="/blog" element={<AllBlogsList />} />
                    <Route path="/latest-news" element={<LatestNews />} />
                    <Route path="/nodal-centre" element={<NodalCentre />} />
                    <Route path="/student-corner" element={<StudentCorner />} />
                    <Route path="/certificate-course" element={<CertificateCourse />} />
                    <Route path="/diploma-course" element={<DiplomaCouser />} />
                    <Route path="/post-graduate-course" element={<PostGraduateCourse />} />
                    <Route path="/medical-degrees-course" element={<MedicalDegreesCourse />} />
                    <Route path="/undergraduate-degrees-course" element={<UndergraduateDegreesCourse />} />
                    <Route path='/admission-form-certificate' element={<AdmissionFormCertificate />} />


                </Route>


                {/* <AdminProtectedRoute>  */}

                <Route path="/admin/sign-in" element={<AdminSign />} />
                <Route path='admin' element={<AdminLayout />}>
                    <Route path='notice-list' element={<NoticeList />} />
                    <Route path='add-notice-management' element={<AddNewNotice />} />
                    <Route path='admin_profile' element={<AdminProfile />} />
                    <Route path='update-notice/:noticeId' element={<UpdateNoticeBoard />} />
                    <Route path='EditProfile' element={<EditProfile />} />
                    <Route path='ChangePassword' element={<ChangePasswaord />} />
                    <Route path='upload-photo' element={<UploadImage />} />
                    <Route path='blog_management' element={<BlogAdmin />} />
                    <Route path='all-class-list' element={<ClassList />} />

                </Route>

                <Route path='*' element={<h1 className='text-center mt-20 text-3xl font-bold'>404! Page Not Found</h1>} />

            </Routes>

        </>
    )
}

export default Router
