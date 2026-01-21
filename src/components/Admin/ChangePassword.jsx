import React, { useState } from 'react';

import { Eye, EyeOff } from 'lucide-react';


const ChangePassword = () => {
  // const {
  //   register,
  //   handleSubmit,
  //   watch,
  //   reset,
  //   formState: { errors },
  // } = useForm();

  // const [isLoading, setIsLoading] = useState(false);
  // const [showPassword, setShowPassword] = useState(false);
  // const [rshowPassword, setRShowPassword] = useState(false);
  // const newPasswordValue = watch("newPassword");
  // const confirmPasswordValue = watch("confirmPassword");

  // const onSubmitUser = async (data) => {
  //   const token = localStorage.getItem("userToken");
  //   if (!token) {
  //     toast.error("Session expired! Kripya login karein.",{ className: "big-toast" });
  //     return;
  //   }

  //   try {
  //     setIsLoading(true);
  //     const response = await api.put("api/admin/change-password",
  //       {},
  //       {
  //         headers: {
  //           'Authorization': `Bearer ${token}`,
  //           'newPassword': data.newPassword,
  //           'accept': '*/*'
  //         },
  //       }
  //     );
  //     if (response.data.status === 200 || response.status === 200) {
  //       toast.success(response.data.message || "Password changed successfully! ✅",{ className: "big-toast" });
  //       reset();
  //     }
  //   } catch (error) {
  //     console.error("API Error:", error.response?.data || error.message);
  //     const errorMessage = error.response?.data?.message || "Failed to change password.";
  //     toast.error(errorMessage,{ className: "big-toast" });
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  return (
    <div className="max-w-lg animate-fadeIn">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Security Settings</h2>
        <p className="text-sm text-gray-500">Apna naya password yahan set karein.</p>
      </div>

      {/* <form className="space-y-5" onSubmit={handleSubmit(onSubmitUser)}>

       
        <div className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-1">New Password*</label>
          <div className="relative">
            <input type={showPassword ? "text" : "password"}
              placeholder="••••••••"  {...register("newPassword", {
                required: "New password required",
              })}
              className={`w-full p-2.5 pr-10 border rounded-lg outline-none transition-all ${errors.newPassword ? 'border-red-500' : 'border-gray-300 focus:border-indigo-500'
                }`}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute cursor-pointer right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.newPassword && <p className="mt-1 text-xs text-red-600 font-medium">{errors.newPassword.message}</p>}
        </div>






        <div className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Confirm New Password*</label>
          <input placeholder="••••••••"
            type={rshowPassword ? "text" : "password"}
            {...register("confirmPassword", {
              required: "Please Password confirm",
              validate: (value) => value === newPasswordValue || "Passwords match nahi kar rahe"
            })}
            className={`w-full p-2.5 border rounded-lg outline-none transition-all ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300 focus:border-indigo-500'
              }`}
          />
 
          <button type="button" onClick={() => setRShowPassword(!rshowPassword)}
            className="absolute cursor-pointer right-3 top-12 -translate-y-1/2 text-slate-400 hover:text-indigo-600"
          >
            {rshowPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-red-600 font-medium">{errors.confirmPassword.message}</p>
          )}
        </div>

       
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full transition-colors duration-300 ${confirmPasswordValue && newPasswordValue === confirmPasswordValue
            ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]'
            : confirmPasswordValue ? 'bg-red-500' : 'bg-slate-300'
            }`} />

          <p className={`text-sm font-medium transition-colors duration-300 ${confirmPasswordValue && newPasswordValue === confirmPasswordValue
            ? 'text-green-600' : confirmPasswordValue
              ? 'text-red-500' : 'text-slate-500'
            }`}>
            {confirmPasswordValue && newPasswordValue === confirmPasswordValue
              ? "Passwords matched!" : confirmPasswordValue ? "Passwords do not match"
                : "Please confirm your password"}
          </p>
        </div>

        <button type="submit" disabled={isLoading}
          className={`w-full py-3 cursor-pointer rounded-lg text-white font-bold transition-all shadow-md ${isLoading ? 'bg-amber-600 cursor-not-allowed' : 'bg-amber-600 hover:bg-amber-700 active:scale-95'
            }`}
        >
          {isLoading ? "Updating..." : "Update Password"}
        </button>
      </form> */}
    </div>
  );
};

export default ChangePassword;