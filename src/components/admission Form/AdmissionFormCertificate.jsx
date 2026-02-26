import React from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { FaRupeeSign } from "react-icons/fa";
const AdmissionFormCertificate = () => {
  // 1. Destructure methods from useForm
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  // 2. Watch specific fields for conditional rendering
  const feePaid = watch("feePaid");
  const location = useLocation();
  const selectedCourse = location.state?.courseName || "";

  // 3. The onSubmit function receiving the formatted data
  const onSubmit = (data) => {

    console.log("Form Submitted Successfully:", data);

    // Example: Create FormData for backend upload
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (key === 'photo' || key === 'signature' || key === 'aadhaarCard') {
        formData.append(key, data[key][0]); // Append the file object
      } else {
        formData.append(key, data[key]);
      }
    });

    alert("Application Submitted! Check Console for data object.");
  };


  const inputClass = () => `w-full px-4 py-2 border border-gray-300 rounded-lg  `;

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-2xl rounded-2xl my-10 mt-25">
      <h1 className="text-3xl font-bold text-center text-[#1800ad] mb-8">
        Admission Form - Anarya Open University
      </h1>

      {/* 4. Use handleSubmit from the hook */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">

        {/* 1. Personal Information */}
        <section>
          <h2 className="text-2xl font-semibold text-red-700 mb-6">
            1. Personal Information
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name (As per Aadhaar) <span className="text-red-600">*</span>
              </label>
              <input
                {...register("fullName", { required: "Full Name is required" })}
                type="text"
                className={inputClass()} />
              {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender <span className="text-red-600">*</span>
              </label>
              <select
                {...register("gender", { required: true })}
                className={inputClass()}
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date of Birth <span className="text-red-600">*</span>
              </label>

              <input  {...register("dob", { required: true })} type="date"
                className={inputClass()}
              />

            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                {...register("email", { required: true })}
                type="email"
                className={inputClass()}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <input  {...register("mobile", {
                required: "Mobile is required",
                pattern: { value: /^[0-9]{10}$/, message: "Must be 10 digits" }
              })}
                type="tel"
                className={inputClass()}
              />
              {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">    Alternate Mobile Number   </label>
              <input  {...register("alternateMobile")} type="tel"
                className={inputClass()}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Aadhaar Number <span className="text-red-600">*</span>
              </label>
              <input
                {...register("aadhaar", {
                  required: "Aadhaar is required",
                  pattern: { value: /^[0-9]{12}$/, message: "Must be 12 digits" }
                })}
                type="text"
                placeholder="12 digits"
                className={inputClass()}
              />
              {errors.aadhaar && <p className="text-red-500 text-xs mt-1">{errors.aadhaar.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nationality
              </label>
              <input
                {...register("nationality", { required: true })}
                defaultValue="Indian"
                type="text"
                className={inputClass()}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1"> Marital Status </label>
              <select
                {...register("maritalStatus")}
                className={inputClass()}
              >
                <option value="">Select</option>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Divorced">Divorced</option>
                <option value="Widowed">Widowed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Blood Group
              </label>
              <select  {...register("bloodGroup")}
                className={inputClass()}
              >
                <option value="">Select</option>
                <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
                <option>AB+</option><option>AB-</option><option>O+</option><option>O-</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Father's Name <span className="text-red-600">*</span>
              </label>
              <input {...register("fatherName", { required: true })} type="text"
                className={inputClass()}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mother's Name <span className="text-red-600">*</span>
              </label>
              <input  {...register("motherName", { required: true })} type="text"
                className={inputClass()}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Parent/Guardian Mobile
              </label>
              <input   {...register("guardianMobile")} type="tel"
                className={inputClass()}
              />
            </div>

          </div>

          {/* Address */}
          <h3 className="text-lg font-semibold mt-8 mb-4">Permanent Address</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <input {...register("houseNo", { required: true })} placeholder="House No / Street" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input {...register("cityVillage", { required: true })} placeholder="City / Village" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input {...register("district", { required: true })} placeholder="District" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input {...register("blockTehsil")} placeholder="Block / Tehsil" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input {...register("state", { required: true })} placeholder="State" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input {...register("pinCode", { required: true, pattern: /^[0-9]{6}$/ })} placeholder="PIN Code" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          </div>

          {/* Course Details */}
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Course Applying For <span className="text-red-600">*</span>
              </label>
              <input
                {...register("courseApplyingFor", { required: true })}
                type="text"
                defaultValue={selectedCourse}
                readOnly
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              />

            </div>

            {/* <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Course Level <span className="text-red-600">*</span>
              </label>
              <select
                {...register("courseLevel", { required: true })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">Select</option>
                <option>Certificate</option>
                <option>Diploma</option>
                <option>Undergraduate</option>
                <option>Postgraduate</option>
                <option>Medical</option>
              </select>
            </div> */}
          </div>
        </section>




        {/* 2. Educational Qualifications */}
        {/* <section>
          <h2 className="text-2xl font-semibold text-red-700 mb-6">
            2. Educational Qualifications
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left">Examination</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">School / College</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Board / University</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Year</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Percentage</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">10th</td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("tenthSchool", { required: true })} className="w-full border-none outline-none" /></td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("tenthBoard", { required: true })} className="w-full border-none outline-none" /></td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("tenthYear", { required: true })} type="number" className="w-full border-none outline-none" /></td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("tenthPercentage", { required: true })} type="number" step="0.01" className="w-full border-none outline-none" placeholder="%" /></td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">12th</td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("twelfthSchool", { required: true })} className="w-full border-none outline-none" /></td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("twelfthBoard", { required: true })} className="w-full border-none outline-none" /></td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("twelfthYear", { required: true })} type="number" className="w-full border-none outline-none" /></td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("twelfthPercentage", { required: true })} type="number" step="0.01" className="w-full border-none outline-none" placeholder="%" /></td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Graduation</td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("graduationCollege")} className="w-full border-none outline-none" /></td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("graduationUniversity")} className="w-full border-none outline-none" /></td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("graduationYear")} type="number" className="w-full border-none outline-none" /></td>
                  <td className="border border-gray-300 px-4 py-2"><input {...register("graduationPercentage")} type="number" step="0.01" className="w-full border-none outline-none" placeholder="%" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section> */}

        {/* 3. Uploads */}
        <section>
          <h2 className="text-2xl font-semibold text-red-700 mb-6">
            3. Document Uploads
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Passport Size Photo <span className="text-red-600">*</span>
              </label>
              {/* Note: File inputs with React Hook Form need validation to ensure file exists */}
              <input
                {...register("photo", { required: "Photo is required" })}
                type="file"
                accept="image/*"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-red-600 file:text-white"
              />
              {errors.photo && <p className="text-red-500 text-xs mt-1">{errors.photo.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Signature <span className="text-red-600">*</span>
              </label>
              <input
                {...register("signature", { required: "Signature is required" })}
                type="file"
                accept="image/*"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-red-600 file:text-white"
              />
            </div>


            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Highest Education Certificate <span className="text-red-600">*</span>
              </label>
              <input
                {...register("HighestEducationCertificate", { required: "Highest Education Certificate is required" })}
                type="file"
                accept="image/*"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-red-600 file:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">  Aadhaar Card <span className="text-red-600">*</span>  </label>
              <input {...register("aadhaarCard", { required: "Aadhaar Card is required" })}
                type="file" multiple accept="image/*,application/pdf"
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-red-600 file:text-white"
              />
            </div>
          </div>
        </section>

        {/* 4. Medical Details */}
        <section>
          <h2 className="text-2xl font-semibold text-red-700 mb-6">
            4. Medical Details (Optional)
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Any Physical Disability?
              </label>
              <div className="flex gap-6">
                <label><input {...register("physicalDisability")} type="radio" value="Yes" /> Yes</label>
                <label><input {...register("physicalDisability")} type="radio" value="No" defaultChecked /> No</label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Medical Condition (If any)
              </label>
              <textarea
                {...register("medicalCondition")}
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* 5. Payment Details */}
        <section>
          <h2 className="text-2xl font-semibold text-red-700 mb-6">
            5. Payment Details
          </h2>
          <div className="grid md:grid-cols-2 gap-6 items-start">
            {/* QR Code Side */}
            <div className="text-center">
              <div className="flex justify-center  items-center text-lg font-bold text-red-700 mb-2 ">
                <p className="mr-2">Pay </p>
                <FaRupeeSign className=" text-sm" />
                <p> 4600</p></div>
              <p className="text-sm text-gray-600 mb-4">
                Scan this QR code using PhonePe, Google Pay, Paytm या UPI app
              </p>
              <img
                src="https://www.diai.co.in/assets/qr.jpeg"
                alt="Payment QR Code"
                className="mx-auto w-64 h-64 object-contain border-2 border-gray-300 rounded-lg shadow-md"
              />
            </div>

            {/* Upload Side */}
            <div>
              <div className="border-2 border-red-600 p-4 bg-red-50 rounded-lg text-center mb-4">
                <p className="text-3xl font-bold text-red-700"><FaRupeeSign className="absolute ml-20 md:ml-40 text-2xl mt-2" />  4600</p>

              </div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Payment Screenshot <span className="text-red-600">*</span>
              </label>
              <input
                {...register("paymentScreenshot", {
                  required: "Payment Screenshot is required"
                })}
                type="file"
                accept="image/*,.pdf"
                className="block w-full text-sm text-gray-500 
                   file:mr-4 file:py-2 file:px-4 file:rounded 
                   file:border-0 file:bg-red-600 file:text-white 
                   hover:file:bg-red-700 cursor-pointer"
              />
              <p className="mt-1 text-xs text-gray-500">
                Upload clear screenshot of successful payment (UPI transaction ID visible हो)
              </p>
            </div>
          </div>
        </section>

        {/* 6. Declaration */}
        <section className="border-t-2 border-red-700 pt-8">
          
          <div className="bg-gray-50 p-6 rounded-lg">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                {...register("declaration", { required: "You must accept the declaration" })}
                type="checkbox"
                className="mt-1 w-5 h-5 text-red-600"
              />
              <span className="text-gray-800">
                I hereby declare that the information provided above is true and correct to the best of my knowledge.
              </span>
            </label>
            {errors.declaration && <p className="text-red-500 font-bold mt-2">{errors.declaration.message}</p>}
          </div>


        </section>

        {/* Submit */}
        <div className="text-center mt-12">
          <button
            type="submit"
            className="px-10 py-4 bg-red-700 text-white text-lg font-semibold rounded-xl hover:bg-red-800 transition shadow-lg"
          >
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdmissionFormCertificate;