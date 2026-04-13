import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';


const EditProfile = () => {
  
    const navigate = useNavigate();
    const { register, handleSubmit, setValue, reset, formState: { errors } } = useForm();

    const [isLoading, setIsLoading] = useState(false);
    const [previewImage, setPreviewImage] = useState(user?.profilePhotoPath);
    const [imageBase64, setImageBase64] = useState("");

    const handleImageChange = (e) => {
       
    };

    const onSubmit = async (data) => {
       
    };
    useEffect(() => {
       
       
    }, []);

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