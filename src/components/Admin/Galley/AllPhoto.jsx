import React, { useState, useEffect, useRef } from "react";
import toast, { Toaster } from "react-hot-toast";
import api from "../../api/axios";
import UploadImage from "./UploadImage";

const AllPhoto = () => {
  const [photos, setPhotos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Viewer State
  const [viewImage, setViewImage] = useState(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const fetchPhotos = async () => { 
    try {
      setLoading(true);

      const token = localStorage.getItem("userToken");

      const res = await api.get(
        "/gallery/all?page=0&size=100&sortBy=createdAt&direction=desc",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setPhotos(res.data.responseBody.notices || []);
    } catch (err) {
      toast.error("Failed to load photos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const handleDelete = async (e, photoId) => {
    e.stopPropagation();
    if (!window.confirm("Permanent delete this photo?")) return;

    try {
      const token = localStorage.getItem("userToken");

      await api.delete(`/gallery/delete/${photoId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Photo removed");
      fetchPhotos();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans mb-20">
      <Toaster position="top-right" />

      {/* Header Area */}
      <header className="bg-white border-b border-slate-200 px-8 py-6 sticky top-0 z-40 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Gallery
            </h1>
            <p className="text-slate-500 font-medium">
              Manage and curate university photos
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="hidden md:flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4v16m8-8H4"
              ></path>
            </svg>
            Add Photo
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-12 px-6">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-64 bg-slate-200 animate-pulse rounded-2xl"
              />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <p className="text-slate-400 text-lg">
              The gallery is currently empty.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {photos.map((photo) => (
              <div
                key={photo.photoId}
                onClick={() => {
                  setViewImage(photo);
                  setScale(1);
                  setPosition({ x: 0, y: 0 });
                }}
                className="group relative bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-zoom-in"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={photo.photoUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <h3 className="font-bold text-slate-700 truncate mr-4">
                    {photo.title || "Untitled"}
                  </h3>
                  <button
                    onClick={(e) => handleDelete(e, photo.photoId)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      ></path>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Mobile/Floating FAB */}
      <button
       
        className="fixed bottom-8 right-8 md:bottom-12 md:right-12 w-16 h-16 bg-indigo-600 text-white rounded-full shadow-2xl hover:bg-indigo-700 hover:scale-110 transition-all flex items-center justify-center z-50 md:hidden"
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 4v16m8-8H4"
          ></path>
        </svg>
      </button>

      

      {isModalOpen && (
        <UploadImage
          onClose={() => setIsModalOpen(false)}
          onSuccess={fetchPhotos}
        />
      )}
    </div>
  );
};

export default AllPhoto;
