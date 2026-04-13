import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Anaryalogo from "../../assets/UDYAMLOGO.jpeg";
import { Link } from "lucide-react";

const AdminSign = () => {
  const [isChecked, setIsChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");
  const [otpError, setOtpError] = useState("");
  const [view, setView] = useState("signin");
  const [showpassword, setShowpassword] = useState(false);
  const navigate = useNavigate();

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

  };

  // ✅ Fix 1: Properly formatted handleSendOTP
  const handleSendOTP = async () => {


  };

  // ✅ Fix 2: OTP Input Handler
  const handleOtpChange = (e) => {

  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 ">
      <div
        className="hidden md:flex w-[45%] h-screen   flex-col items-center justify-center bg-[#06111B]"

      >
        <div className="relative h-full flex justify-center items-center border w-full">
          <div className={`flex flex-col    p-10 rounded-lg relative text-center `}
          >
            <div className="flex items-center  relative  ">
              <img
                src={Anaryalogo}
                alt="Anarya Logo"
                className=" h-auto rounded-xl"
              />

            </div>x 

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
                  type="number"
                  placeholder="Enter Mobile number"
                  className="w-full h-10 outline-none border-b-2 border-green-300 text-xl"
                  {...register("email", { required: "Email is required" })}
                />
                {errors.email && (
                  <p className="text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div className="flex justify-between items-center w-2/5">

                <p
                  className="text-blue-800 cursor-pointer"
                  onClick={() => setView("forgot")}
                >
                  Forgot Password?
                </p>

                <Link to="/sign-up" className=" cursor-pointer"             >
                  Sign Upm
                </Link>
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
