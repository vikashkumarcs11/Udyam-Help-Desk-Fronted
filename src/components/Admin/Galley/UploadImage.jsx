import React, { useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const UploadImage = ({ onClose, onSuccess }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return toast.error("Please select an image");
    if (!title.trim()) return toast.error("Please enter a title");

    setLoading(true);
    const toastId = toast.loading("Processing upload...");

    try {
      const token = localStorage.getItem("userToken");

      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = async () => {
        const base64String = reader.result.split(",")[1]; // pure base64

        // 1️⃣ Upload to S3 (WITH TOKEN)
        const uploadRes = await api.post(
          "auth/upload-base64-images-on-s3-bucket",
          [base64String],
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const photoUrl = uploadRes.data.responseBody[0];

        // 2️⃣ Create gallery entry (WITH TOKEN)
        await api.post(
          "gallery/create",
          { photoUrl, title: title.trim() },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        toast.success("Photo added to gallery!", { id: toastId });
        onSuccess();
        onClose();
      };
    } catch (err) {
      toast.error("Upload failed. Check your connection.", { id: toastId });
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="text-xl font-bold text-slate-800">Add New Photo</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors text-2xl"
          >
            &times;
          </button>
        </div>

        <div className="p-8 space-y-6">
          {/* Custom File Upload UI */}
          <div className="relative group">
            {!preview ? (
              <label className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer bg-slate-50 group-hover:bg-slate-100 group-hover:border-indigo-400 transition-all">
                <div className="flex flex-col items-center justify-center pt-5 pb-6 text-slate-500">
                  <svg
                    className="w-10 h-10 mb-3 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    ></path>
                  </svg>
                  <p className="text-sm font-medium">
                    Click to upload or drag & drop
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="relative w-full h-44 rounded-xl overflow-hidden border border-slate-200 shadow-inner">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-contain bg-slate-50"
                />
                <button
                  onClick={() => setPreview(null)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-lg hover:bg-red-600 transition"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    ></path>
                  </svg>
                </button>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">
              Photo Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Campus Summer Event"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-semibold hover:bg-slate-200 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleUpload}
              disabled={loading}
              className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 shadow-lg shadow-indigo-200 disabled:opacity-50 transition-all active:scale-95"
            >
              {loading ? "Processing..." : "Upload Photo"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadImage;
