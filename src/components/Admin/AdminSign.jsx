import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

import { useForm } from 'react-hook-form';

const AdminSign = () => {
    const [isChecked, setIsChecked] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    // const [otp, setOtp] = useState("");
    // const [forgotEmail, setForgotEmail] = useState("");
    // const [otpError, setOtpError] = useState('');
    // const [view, setView] = useState('signin');
    // const [showpassword, setShowpassword] = useState(false);
    // const navigate = useNavigate();
    // const { login } = useAuth();
    // const { register, handleSubmit, setValue, getValues, setError, formState: { errors } } = useForm();

    // useEffect(() => {
    //     const savedEmail = localStorage.getItem("rememberedAdminEmail");
    //     if (savedEmail) {
    //         setValue("email", savedEmail);
    //         setIsChecked(true);
    //     }
    // }, [setValue]);

    // const onSubmitUser = async (data) => {
    //     try {
    //         setIsLoading(true);
    //         const res = await api.post("api/auth/login", null, {
    //             headers: { email: data.email, password: data.password }
    //         });
    //         const responseData = res.data?.responseBody;
    //         const token = responseData?.token;
    //         const role = responseData?.user?.role?.role;

    //         if (role !== "ADMIN") return toast.error("Admin access only", { className: "big-toast" });

    //         const userData = {
    //             number: responseData?.user?.userDetail?.phoneNumber,
    //             fullName: responseData?.user?.userDetail?.fullName,
    //             profilePhotoPath: responseData?.user?.userDetail?.profilePhotoPath,
    //             role,
    //         };

    //         login(userData, token);

    //         if (isChecked) localStorage.setItem("rememberedAdminEmail", data.email);
    //         else localStorage.removeItem("rememberedAdminEmail");

    //         toast.success("Admin Login successful", { className: "big-toast" });
    //         navigate("dashboard");
    //     } catch (error) {
    //         toast.error(error?.response?.data?.message || "Something went wrong", { className: "big-toast" });
    //     } finally { setIsLoading(false); }
    // };





    // // ✅ Fix 1: Properly formatted handleSendOTP
    // const handleSendOTP = async () => {
    //     if (!forgotEmail) return toast.error("Please enter email address", { className: "big-toast" });
    //     setIsLoading(true);
    //     try {
    //         const res = await api.put("api/auth/forgot-password", null, {
    //             headers: { email: forgotEmail }
    //         });
    //         toast.success(res?.data?.message || "OTP sent to your email", { className: "big-toast" });
    //         setView('otp'); // Go to OTP screen
    //     } catch (error) {
    //         toast.error(error?.response?.data?.message || "Server error", { className: "big-toast" });
    //     } finally { setIsLoading(false); }
    // };



    // // ✅ Fix 2: OTP Input Handler
    // const handleOtpChange = (e) => {
    //     const value = e.target.value;
    //     if (!/^\d*$/.test(value)) return;
    //     setOtp(value);
    //     if (value.length < 6) setOtpError('OTP must be 6 digits');
    //     else setOtpError('');
    // };



    // // ✅ Fix 3: Verify OTP Logic
    // const verifyOtp = async () => {
    //     if (otp.length !== 6) return toast.error('Please enter a valid 6-digit OTP', { className: "big-toast" });
    //     setIsLoading(true);
    //     try {
    //         const res = await api.put("api/auth/verify-otp-for-forgot-password", null, {
    //             headers: { email: forgotEmail, otp: otp }
    //         });
    //         toast.success(res?.data?.message || "OTP verified successfully", { className: "big-toast" });

    //         const timer = setTimeout(() => {
    //             window.location.reload();
    //         }, 1000);
    //     } catch (error) {
    //         toast.error(error?.response?.data?.message || 'Invalid OTP', { className: "big-toast" });
    //     } finally { setIsLoading(false); }
    // };

    return (
        <div className='flex items-center justify-center h-screen bg-gray-100'>
            <div className='hidden md:flex w-1/2 h-screen bg-gradient-to-tr from-cyan-700 via-emerald-500 to-green-300 flex-col items-center justify-center'>
                <img src={logo} alt="Logo" className='h-70 w-70 rounded-lg' />
                <p className='text-7xl font-bold mt-10 text-white'>Admin</p>
            </div>

            <div className='w-full md:w-3/4 flex flex-col items-center justify-center'>
                {view === 'signin' && (
                    <div className='flex flex-col items-center w-full animate-fadeIn'>
                        <div className='mb-14'><p className='text-6xl font-bold'>Sign in</p></div>
                        <form onSubmit={handleSubmit(onSubmitUser)} className="space-y-6 flex flex-col items-center w-full">
                            <div className='w-2/5'>
                                <input type="email" placeholder='Email address' className='w-full h-10 outline-none border-b-2 border-green-300 text-xl'
                                    {...register('email', { required: 'Email is required' })} />
                                {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
                            </div>
                            <div className='relative w-2/5'>
                                <input type={showpassword ? "text" : "password"} placeholder='Password'
                                    className='w-full h-10 outline-none border-b-2 border-green-300 text-xl'
                                    {...register('password', { required: 'Password is required' })} />
                                <span onClick={() => setShowpassword(!showpassword)} className="absolute cursor-pointer right-2 top-2">
                                    <FontAwesomeIcon icon={showpassword ? faEyeSlash : faEye} />
                                </span>
                            </div>
                            <div className="flex justify-between items-center w-2/5">
                                <label className="text-sm flex items-center gap-2">
                                    <input type="checkbox" checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)} /> Remember me
                                </label>
                                <p className='text-blue-800 cursor-pointer' onClick={() => setView('forgot')}>Forgot Password?</p>
                            </div>
                            <button type="submit" className="cursor-pointer bg-gradient-to-tr from-cyan-700 via-emerald-500 p-3 rounded-lg w-32 text-white font-bold">
                                {isLoading ? "Sign In..." : "Sign In"}
                            </button>
                        </form>
                    </div>
                )}

                {view === 'forgot' && (
                    <div className='flex flex-col items-center w-full animate-fadeIn'>
                        <p className='text-3xl font-bold mb-5 text-emerald-600'>Forgot Password?</p>
                        <input type="email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)}
                            placeholder='Enter email' className='w-1/3 h-10 border-b-2 mt-10 border-green-300 outline-none text-xl mb-7' />
                        <button onClick={handleSendOTP} disabled={isLoading} className='bg-gradient-to-tr from-cyan-700 via-emerald-500 p-3 rounded-lg w-32 text-white font-bold'>
                            {isLoading ? "Sending..." : "SEND"}
                        </button>
                        <p onClick={() => setView('signin')} className='text-blue-700 cursor-pointer mt-5'>Back to Sign in</p>
                    </div>
                )}

                {view === 'otp' && (
                    <div className='flex flex-col items-center w-full animate-fadeIn'>
                        <h3 className="text-2xl font-bold mb-4 text-emerald-600">Enter OTP</h3>
                        <input type="text" value={otp} onChange={handleOtpChange} maxLength={6} placeholder="------"
                            className="w-72 p-4 text-3xl text-center border-2 border-amber-400 rounded-2xl mb-5" />
                        {otpError && <p className="text-red-500 mb-3">{otpError}</p>}
                        <button onClick={verifyOtp} disabled={isLoading} className='bg-gradient-to-tr from-cyan-700 via-emerald-500 to-green-300 p-3 rounded-lg w-32 text-white font-bold'>
                            {isLoading ? "Verifying..." : "VERIFY"}
                        </button>
                        <p onClick={() => setView('signin')} className='text-blue-700 cursor-pointer mt-5'>Back to Sign in</p>

                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminSign;