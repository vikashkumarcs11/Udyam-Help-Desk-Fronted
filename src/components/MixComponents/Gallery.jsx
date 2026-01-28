import React, { useState, useRef, useEffect } from "react";
import api from "../api/axios";
const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Zoom & Pan States
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const imgRef = useRef(null);

  const resetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleZoom = (delta) => {
    setScale((prev) => Math.min(Math.max(prev + delta, 1), 4));
  };

  const handleMouseDown = (e) => {
    if (scale > 1) {
      setIsDragging(true);
      e.preventDefault();
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && scale > 1) {
      setPosition((prev) => ({
        x: prev.x + e.movementX,
        y: prev.y + e.movementY,
      }));
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  const openModal = (index) => {
    setCurrentIndex(index);
    setModalOpen(true);
    resetZoom();
  };

  const closeModal = () => {
    setModalOpen(false);
    resetZoom();
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    resetZoom();
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    resetZoom();
  };

  // Wheel zoom
  useEffect(() => {
    const handleWheel = (e) => {
      if (modalOpen) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.2 : -0.2;
        handleZoom(delta);
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [modalOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!modalOpen) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  // Fetch images from API
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await api.get(
          "gallery/all?page=0&size=100&sortBy=createdAt&direction=desc",
        );

        const fetchedImages = response.data.responseBody.notices.map(
          (notice) => ({
            id: notice.photoId,
            src: notice.photoUrl,
            title: notice.title?.trim() || "Untitled",
            alt: notice.title?.trim() || "Gallery image",
          }),
        );

        setImages(fetchedImages);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load gallery");
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#43559d] mb-12">
          University Life Gallery
        </h2>

        {/* Loading / Error / Empty States */}
        {loading && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">Loading gallery...</p>
          </div>
        )}
        {error && (
          <div className="text-center py-20">
            <p className="text-xl text-red-600">{error}</p>
          </div>
        )}
        {!loading && !error && images.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">
              No images in the gallery yet.
            </p>
          </div>
        )}

        {/* Grid of Thumbnails */}
        {!loading && !error && images.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {images.map((image, index) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-xl shadow-md cursor-pointer bg-white border border-slate-200 aspect-square"
                onClick={() => openModal(index)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Hover overlay with title */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <p className="text-white text-sm md:text-base font-medium truncate px-4 w-full text-center">
                    {image.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Full-Screen Modal */}
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center overflow-hidden"
            onClick={closeModal}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 md:top-6 md:right-6 z-60 text-white/80 hover:text-white transition p-2 bg-black/30 rounded-full"
              onClick={closeModal}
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Zoom Controls */}
            <div
              className="absolute top-4 left-1/2 -translate-x-1/2 z-60 flex items-center gap-4 bg-black/60 backdrop-blur-md px-5 py-3 rounded-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => handleZoom(-0.5)}
                className="text-white hover:text-gray-300"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M20 12H4"
                  />
                </svg>
              </button>
              <span className="text-white text-sm font-mono w-14 text-center">
                {Math.round(scale * 100)}%
              </span>
              <button
                onClick={() => handleZoom(0.5)}
                className="text-white hover:text-gray-300"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>
              <span className="text-white/30 mx-2">|</span>
              <button
                onClick={resetZoom}
                className="text-white text-sm hover:text-gray-300"
              >
                Reset
              </button>
            </div>

            {/* Navigation Arrows (only if more than one image) */}
            {images.length > 1 && (
              <>
                <button
                  className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-60 text-white/70 hover:text-white p-4 bg-black/40 rounded-full transition"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                >
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-60 text-white/70 hover:text-white p-4 bg-black/40 rounded-full transition"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                >
                  <svg
                    className="w-10 h-10"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round rounded"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </>
            )}

            {/* Image Container */}
            <div
              className="w-full h-full flex items-center justify-center"
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <img
                ref={imgRef}
                src={images[currentIndex].src}
                alt={images[currentIndex].alt}
                className={`max-w-full max-h-full object-contain select-none transition-transform duration-200 ${
                  scale > 1 ? "cursor-grab active:cursor-grabbing" : ""
                } ${isDragging ? "cursor-grabbing" : ""}`}
                style={{
                  transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                }}
                onMouseDown={scale > 1 ? handleMouseDown : undefined}
                onClick={(e) => e.stopPropagation()}
                draggable={false}
              />
            </div>

            {/* Caption & Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-60 bg-black/60 backdrop-blur-md px-8 py-4 rounded-2xl max-w-4xl text-center">
              <p className="text-white text-lg md:text-2xl font-semibold">
                {images[currentIndex].title}
              </p>
              {images.length > 1 && (
                <p className="text-white/70 text-sm md:text-base mt-2">
                  {currentIndex + 1} / {images.length}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
