import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import bgsingImage from "../../assets/Bg-admin/sign1.jpg";
import { useForm } from "react-hook-form";
import Anaryalogo from "../assets/logo/LogoforFooter2.png";
import { useAuth } from "../Context/AuthContext";
import api from "../api/axios";

import toast from "react-hot-toast";
const AdminSign = () => {
  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [otpError, setOtpError] = useState("");
  const [view, setView] = useState("signin");
  const [showpassword, setShowpassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    setError,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedAdminEmail");
    if (savedEmail) {
      setValue("email", savedEmail);
      setIsChecked(true);
    }
  }, [setValue]);

  const onSubmitUser = async (data) => {
    try {
      setIsLoading(true);
      const res = await api.post("auth/login", null, {
        headers: { email: data.email, password: data.password },
      });
      const responseData = res.data?.responseBody;
      const token = responseData?.token;
      const role = responseData?.user?.role?.role;

      if (role !== "ADMIN")
        return toast.error("Admin access only", { className: "big-toast" });

      const userData = {
        number: responseData?.user?.userDetail?.phoneNumber,
        fullName: responseData?.user?.userDetail?.fullName,
        profilePhotoPath: responseData?.user?.userDetail?.profilePhotoPath,
        role,
      };

      login(userData, token);

      if (isChecked) localStorage.setItem("rememberedAdminEmail", data.email);
      else localStorage.removeItem("rememberedAdminEmail");

      const toastId = toast.success("Login successful", {
        duration: 3000,  className: "big-toast",
      });

      setTimeout(() => {
        toast.dismiss(toastId);
        navigate("/admin/notice-list");
      }, 1000);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong", {
        className: "big-toast",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Fix 1: Properly formatted handleSendOTP
  const handleSendOTP = async () => {
    if (!forgotEmail)
      return toast.error("Please enter email address", {
        className: "big-toast",
      });
    setIsLoading(true);
    try {
      const res = await api.put("auth/forgot-password", null, {
        headers: { email: forgotEmail },
      });
      toast.success(res?.data?.message || "OTP sent to your email", {
        className: "big-toast",
      });
      setView("otp"); // Go to OTP screen
    } catch (error) {
      toast.error(error?.response?.data?.message || "Server error", {
        className: "big-toast",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Fix 2: OTP Input Handler
  const handleOtpChange = (e) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return;
    setOtp(value);
    if (value.length < 6) setOtpError("OTP must be 6 digits");
    else setOtpError("");
  };

  // ✅ Fix 3: Verify OTP Logic
  const verifyOtp = async () => {
    if (otp.length !== 6)
      return toast.error("Please enter a valid 6-digit OTP", {
        className: "big-toast",
      });
    setIsLoading(true);
    try {
      const res = await api.put("auth/verify-otp-for-forgot-password", null, {
        headers: { email: forgotEmail, otp: otp },
      });
      toast.success(res?.data?.message || "OTP verified successfully", {
        className: "big-toast",
      });

      setTimeout(() => {
        setView("signin");
        setOtp("");
      }, 1000);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Invalid OTP", {
        className: "big-toast",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 ">
      <div
        className="hidden md:flex w-[45%] h-screen   flex-col items-center justify-center"
        style={{ backgroundImage: `url(${bgsingImage})` }}
      >
        <div className="relative h-full flex justify-center items-center border w-full">
          <div
            className={`flex flex-col relative z-10 items-center    h-50 p-10 rounded-lg relative text-center `}
          >
            <div className="flex items-center  relative  ">
              <img
                src={Anaryalogo}
                alt="Anarya Logo"
                className="w-18 sm:w-30 md:w-40  h-auto flex  "
              />
              <div className=" pt-10   md:pt-20 relative ">
                <p
                  style={{ fontFamily: "'Libre Baskerville', serif" }}
                  className="Course text-4xl text-white sm:text-3xl  md:text-6xl font-bold"
                >
                  {" "}
                  ANARYA
                </p>
                <p className="text-2xl sm:text-base md:text-3xl text-white tracking-wide Course">
                  {" "}
                  OPEN UNIVERSITY{" "}
                </p>
              </div>
            </div>
            <pre className="uppercase text-xs sm:text-2xl font-bold pt-2 tracking-[0.2em] md:tracking-[0.4em]   absolute mt-25 md:mt-45 text-orange-500  Course pl-7 ">
              {" "}
              education for owner{" "}
            </pre>
            <div className="flex items-center w-full mt-8 gap-2">
              <div className="flex-1 border-3 border-t border-red-700"></div>
              <div className="h-4 w-4 border-3 rounded-full border-red-700 shrink-0"></div>
              <div className="flex-1 border-3 border-t border-red-700"></div>
            </div>

            <p className="text-7xl font-bold text-red-600">Admin</p>
          </div>
        </div>
      </div>

      <div className="w-full md:w-[55%] flex flex-col items-center justify-center ">
        {view === "signin" && (
          <div className="flex flex-col items-center w-full animate-fadeIn">
            <div className="mb-14">
              <p className="text-6xl font-bold">Sign in</p>
            </div>
            <form
              onSubmit={handleSubmit(onSubmitUser)}
              className="space-y-6 flex flex-col items-center w-full"
            >
              <div className="w-2/5">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full h-10 outline-none border-b-2 border-green-300 text-xl"
                  {...register("email", { required: "Email is required" })}
                />
                {errors.email && (
                  <p className="text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>
              <div className="relative w-2/5">
                <input
                  type={showpassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full h-10 outline-none border-b-2 border-green-300 text-xl"
                  {...register("password", {
                    required: "Password is required",
                  })}
                />
                <span
                  onClick={() => setShowpassword(!showpassword)}
                  className="absolute cursor-pointer right-2 top-2"
                >
                  <FontAwesomeIcon icon={showpassword ? faEyeSlash : faEye} />
                </span>
              </div>
              <div className="flex justify-between items-center w-2/5">
                <label className="text-sm flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) => setIsChecked(e.target.checked)}
                  />{" "}
                  Remember me
                </label>
                <p
                  className="text-blue-800 cursor-pointer"
                  onClick={() => setView("forgot")}
                >
                  Forgot Password?
                </p>
              </div>
              <button
                type="submit"
                className="cursor-pointer bg-gradient-to-tr from-blue-900 via-blue-900 p-3 rounded-lg w-32 text-white font-bold"
              >
                {isLoading ? "Sign In..." : "Sign In"}
              </button>
            </form>
          </div>
        )}

        {view === "forgot" && (
          <div className="flex flex-col items-center w-full animate-fadeIn">
            <p className="text-3xl font-bold mb-5 text-emerald-600">
              Forgot Password?
            </p>
            <input
              type="email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              placeholder="Enter email"
              className="w-1/3 h-10 border-b-2 mt-10 border-green-300 outline-none text-xl mb-7"
            />
            <button
              onClick={handleSendOTP}
              disabled={isLoading}
              className="bg-gradient-to-tr from-red-700 via-red-500 cursor-pointer p-3 rounded-lg w-32 text-white font-bold"
            >
              {isLoading ? "Sending..." : "SEND"}
            </button>
            <p
              onClick={() => setView("signin")}
              className="text-blue-700 cursor-pointer mt-5"
            >
              Back to Sign in
            </p>
          </div>
        )}

        {view === "otp" && (
          <div className="flex flex-col items-center w-full animate-fadeIn">
            <h3 className="text-2xl font-bold mb-4 text-emerald-600">
              Enter OTP
            </h3>
            <input
              type="text"
              value={otp}
              onChange={handleOtpChange}
              maxLength={6}
              placeholder="------"
              className="w-72 p-4 text-3xl text-center border-2 border-amber-400 rounded-2xl mb-5"
            />
            {otpError && <p className="text-red-500 mb-3">{otpError}</p>}
            <button
              onClick={verifyOtp}
              disabled={isLoading}
              className="bg-gradient-to-tr from-cyan-700 via-emerald-500 to-green-300 p-3 rounded-lg w-32 text-white font-bold"
            >
              {isLoading ? "Verifying..." : "VERIFY"}
            </button>
            <p
              onClick={() => setView("signin")}
              className="text-blue-700 cursor-pointer mt-5"
            >
              Back to Sign in
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSign;
