import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useAuth } from '../Context/AuthContext';

const EditProfile = () => {
    const { user, setUser, token } = useAuth();
    const navigate = useNavigate();
    const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm();

    const [isLoading, setIsLoading] = useState(false);
    const [previewImage, setPreviewImage] = useState(user?.profilePhotoPath);
    const [imageBase64, setImageBase64] = useState("");

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                toast.error("File size should be less than 2MB", { className: "big-toast" });
                return;
            }
            setPreviewImage(URL.createObjectURL(file));

            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;

                setImageBase64(base64String.split(',')[1]);
                setValue("profilePhotoPath", base64String);
            };
            reader.readAsDataURL(file);
        }
    };

    const onSubmit = async (data) => {
        const activeToken = token || localStorage.getItem("userToken");

        if (!activeToken) {
            toast.error("Session expired. Please login again.", { className: "big-toast" });
            navigate("/login");
            return;
        }
        try {
            setIsLoading(true);
            let finalImageUrl = user?.profilePhotoPath || "";
            if (data.profilePhotoPath && data.profilePhotoPath.startsWith('data:image')) {
                toast.loading("Uploading image...", { id: "upload", className: "big-toast" });

                const uploadRes = await api.post("customer/upload-base64-images-on-s3-bucket",
                    [imageBase64],
                    {
                        headers: {
                            Authorization: `Bearer ${activeToken}`,
                            'Content-Type': 'application/json'
                        }
                    }
                );
                finalImageUrl = uploadRes.data?.responseBody?.[0] || uploadRes.data?.responseBody?.imageUrl || "";
                toast.success("Image uploaded!", { id: "upload", className: "big-toast" });
            }
            const payload = {
                ...data,
                profilePhotoPath: finalImageUrl,
                block: data.district
            };
            const response = await api.put("admin/update-profile", payload, {
                headers: { Authorization: `Bearer ${activeToken}` }
            });

            if (response.status === 200 || response.data?.status === 200) {
                toast.success("Profile updated successfully!", { className: "big-toast" });
                const updatedUser = { ...user, ...payload };
                localStorage.setItem("user", JSON.stringify(updatedUser));
                setUser(updatedUser);
                setTimeout(() => navigate('/admin/notice-list'), 1500);
            }
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Update Failed", { className: "big-toast" });
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const activeToken = token || localStorage.getItem("userToken");
                if (!activeToken) return;

                const res = await api.get("auth/my-account", {
                    headers: {
                        Authorization: `Bearer ${activeToken}`
                    }
                });

                const userData = res.data?.responseBody || res.data;
                reset(userData);
                setPreviewImage(userData.profilePhotoPath);

                localStorage.setItem("user", JSON.stringify(userData));

            } catch (err) {
                console.error("Profile fetch failed", err);
            }
        };

        fetchProfile();
    }, [token, reset,]);

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 animate-fadeIn bg-white p-6 rounded-2xl shadow-sm">
            <div className="flex items-center gap-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <img
                    src={previewImage}
                    className="h-20 w-20 rounded-full object-cover border-2 border-indigo-500 shadow"
                    alt="profile"
                />
                <label className="cursor-pointer bg-white px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm">
                    Change Photo
                    <input type="file" onChange={handleImageChange} className="hidden" accept="image/*" />
                </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputGroup label="Full Name*" name="fullName" register={register} error={errors.fullName} />
                <InputGroup label="Phone Number" name="phoneNumber" register={register} />
                <InputGroup label="Email*" name="email" register={register} />
                <InputGroup label="City*" name="city" register={register} />
                <InputGroup label="State*" name="state" register={register} />
                <InputGroup label="District*" name="district" register={register} />
                <InputGroup label="Block*" name="block" register={register} />

            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

                <div className="flex flex-col gap-2">
                    <label className="block text-sm font-medium text-gray-700">Gender*</label>
                    <select {...register("gender")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5 px-3 border bg-white outline-none">
                        <option value="MALE">Male</option>
                        <option value="FEMALE">Female</option>
                        <option value="OTHER">Other</option>
                    </select>
                </div>

                <div>

                    <label className="block text-sm font-medium text-gray-700">Zip Code*</label>
                    <input type="text" inputMode="numeric" maxLength={10} placeholder="ZIP Code"
                        className="block w-full mt-3 rounded-lg border-gray-300 shadow-sm p-2.5 border focus:ring-2 focus:ring-indigo-500 outline-none"
                        {...register("zipCode", {
                            required: "ZIP Code is required",
                            pattern: { value: /^[0-9]{1,10}$/, message: "Only numbers allowed", },
                            onChange: (e) => { e.target.value = e.target.value.replace(/\D/g, ""); },
                        })} />

                </div>

            </div>

            <button type="submit" disabled={isLoading}
                className="w-full md:w-max cursor-pointer px-10 py-3 bg-amber-600 text-white rounded-lg font-bold hover:bg-amber-700 disabled:bg-gray-400 shadow-lg transition-all"
            >
                {isLoading ? "Saving..." : "Save Changes"}
            </button>
        </form>
    );
};

const InputGroup = ({ label, name, register, error }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input {...register(name)}
            className="block w-full rounded-lg border-gray-300 shadow-sm p-2.5 border focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        {error && <p className="text-red-500 text-xs mt-1">{error.message}</p>}
    </div>
);

export default EditProfile;