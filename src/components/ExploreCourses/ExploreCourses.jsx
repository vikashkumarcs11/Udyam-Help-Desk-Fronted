import React from 'react';
import { Link } from 'react-router-dom';

const courses = [
  {
    title: 'Certificate Courses',
    description: 'Quick, focused programs to gain professional skills and certifications.',
    image: 'https://cms-resources.prd.timeshighereducation.com/sites/default/files/styles/featured_image/public/2025-01/iStock-diploma.jpg?h=97b75a66&itok=8_Ctw2Dt',
    path: '/certificate-course',
    alt: 'Certificate courses illustration',
  },
  {
    title: 'Diploma Courses',
    description: 'Specialized practical training for career enhancement and skill development.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    path: '/diploma-course',
    alt: 'Diploma courses illustration',
  },
  {
    title: 'Undergraduate Degrees',
    description: 'Build a strong foundation with comprehensive bachelor\'s programs.',
    image: 'https://commencement.mit.edu/sites/default/files/2023-06/0011_2023_Undergrad_Commencement_011_GE_grads_archive.JPG',
    path: '/undergraduate-degrees-course',
    alt: 'Undergraduate degrees illustration',
  },
  {
    title: 'Postgraduate Degrees',
    description: 'Advanced master\'s and doctoral programs for deeper expertise.',
    image: 'https://www.montclair.edu/responsive-media/cache/career-services/wp-content/uploads/sites/93/2018/03/Prepare-for-Graduate-School.jpg.2.2x.generic.jpg',
    path: '/post-graduate-course',
    alt: 'Postgraduate degrees illustration',
  },
  {
    title: 'Medical Degrees',
    description: 'Professional programs in medicine and healthcare.',
    image: 'https://joinatlantis.com/app/uploads/2021/10/shadow-1-850x480.jpeg',
    path: '/medical-degrees-course',
    alt: 'Medical degrees illustration',
  },
];

const ExploreCourses = () => {
  return (
    <section className="bg-gray-50 py-16" id='explore-courses'>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Explore Our <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Courses</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Discover programs designed to shape your future. Each path offers unique opportunities for growth and success.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {courses.map((course, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white"
            >
              {/* Image with aspect ratio */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={course.image}
                  alt={course.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 mb-5 p-2 text-white translate-y-4 transition-transform duration-1000 group-hover:translate-y-0">
                <h3 className="text-lg font-bold ">{course.title}</h3>
                <p className="text-sm opacity-90 mb-2">{course.description}</p>

                <Link to={course.path} className="ml-10 ">
                  <button className="px-6 py-3  bg-white cursor-pointer text-blue-700 rounded-full font-semibold hover:bg-blue-700 hover:text-white transition-colors duration-300">
                    Explore Now
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreCourses;