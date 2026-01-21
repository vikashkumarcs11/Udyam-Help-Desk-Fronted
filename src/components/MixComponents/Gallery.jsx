import React, { useState } from 'react';

const universityImages = [
  {
    id: 1,
    src: "https://www.ctuniversity.in/storage/Event/CT-Event-1744797219.webp",
    alt: "Vibrant cultural festival with students performing traditional dance",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1000",
    alt: "Students celebrating global cultures at university event",
  },
  {
    id: 3,
    src: "https://picsum.photos/id/1035/800/600",
    alt: "Campus lit up during cultural celebration",
  },
  {
    id: 4,
    src: "https://mite.ac.in/wp-content/uploads/2024/05/robotics-lab.jpg",
    alt: "Students working in advanced robotics and AI lab",
  },
  {
    id: 5,
    src: "https://picsum.photos/id/1039/800/600",
    alt: "Group innovation in modern engineering lab",
  },
  {
    id: 6,
    src: "https://media.gettyimages.com/id/2122148349/photo/writing-an-exam-at-the-university.jpg?s=612x612&w=gi&k=20&c=C4nvu9vTm8dLJ6DBG42TRQvzX87hZYX3kSeeJ0aCmJc=",
    alt: "Energetic students on sports ground",
  },
  {
    id: 7,
    src: "https://media.istockphoto.com/id/136192949/photo/university-of-tennessee-hill.jpg?s=612x612&w=0&k=20&c=KF6ujCeGT1tIseDHm6dsQ5LeoiXnl5v3MhHj_wuQ5fA=",
    alt: "University sports culture in action",
  },
  {
    id: 8,
    src: "https://images.pexels.com/photos/247823/pexels-photo-247823.jpeg?cs=srgb&dl=pexels-pixabay-247823.jpg&fm=jpg",
    alt: "Group yoga session on campus lawn for holistic wellness",
  },
  {
    id: 9,
    src: "https://www.iitbhufoundation.org/wp-content/uploads/2024/11/nov-8-24-blog.jpg",
    alt: "Students receiving awards at convocation/scholarship ceremony",
  },
  {
    id: 10,
    src: "https://admin.umt.edu.pk/Media/Site/UMT/FileManager/2022/feb/news/2312.jpg",
    alt: "Proud moment - degree/award distribution on stage",
  },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (index) => {
    setCurrentIndex(index);
    setSelectedImage(universityImages[index].src);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const prevImage = () => {
    const newIndex = (currentIndex - 1 + universityImages.length) % universityImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(universityImages[newIndex].src);
  };

  const nextImage = () => {
    const newIndex = (currentIndex + 1) % universityImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(universityImages[newIndex].src);
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-[#43559d] mb-10">
          University Life Gallery
        </h2>

        {/* Grid of Thumbnails */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {universityImages.map((image, index) => (
            <div key={image.id} className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer aspect-square"
              onClick={() => openModal(index)}  >
              <img src={image.src} alt={image.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy" />

            </div>
          ))}
        </div>

        {/* Full-Screen Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={closeModal}  >
            <button className="absolute cursor-pointer top-4 right-6 text-white text-4xl font-bold hover:text-gray-300 transition" onClick={closeModal}  >
              × </button>

            <button className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer text-white p-3 text-5xl hover:text-gray-800 hover:bg-gray-300 rounded-full transition"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}  >   ‹</button>

            <img src={selectedImage} alt="Full view" className="max-w-[90%] max-h-[90%] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()} />

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-3 text-5xl cursor-pointer hover:text-gray-800 hover:bg-gray-300 rounded-full transition"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}  > ›</button>

            {/* Optional: Image counter */}
            <div className="absolute bottom-6 text-white text-lg">
              {currentIndex + 1} / {universityImages.length}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;