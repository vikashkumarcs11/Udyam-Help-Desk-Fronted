import React, { useEffect, useState } from 'react';
import Lottie from 'react-lottie';
import certificateAnimation from '../../assets/Lottis/Booksstack.json';
import learningAnimation from '../../assets/Lottis/STUDENT (1).json';
import graduationAnimation from '../../assets/Lottis/learning.json';
import { Link } from 'react-router-dom';

const CertificateCourse = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animations after component mount
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const certificateCourses = [
    {
      id: 1,
      title: "Certificate in Modern Literacy (C.M.L)",
      description: "Master digital communication with Spoken English + Basic Computer skills",
      tags: ["Spoken English", "Basic Computer"],
      icon: "💻",
      color: "blue"
    },
    {
      id: 2,
      title: "Certificate Course of Accounts",
      description: "Financial expertise with Spoken English + Commercial Mathematics",
      tags: ["Spoken English", "Commercial Math"],
      icon: "📊",
      color: "emerald"
    },
    {
      id: 3,
      title: "Certificate Course of Entrepreneurship",
      description: "Transform ideas into successful business ventures",
      tags: ["Business", "Innovation"],
      icon: "🚀",
      color: "purple"
    },
    {
      id: 4,
      title: "Certificate Course of Music",
      description: "Express through melody - Spoken English + Music",
      tags: ["Spoken English", "Music"],
      icon: "🎵",
      color: "pink"
    },
    {
      id: 5,
      title: "Certificate Course in Dancing",
      description: "Rhythm and expression with Spoken English + Western Dance",
      tags: ["Spoken English", "Dance"],
      icon: "💃",
      color: "orange"
    },
    {
      id: 6,
      title: "Certificate Course in Drama",
      description: "Master the art of performance and storytelling",
      tags: ["Acting", "Expression"],
      icon: "🎭",
      color: "indigo"
    },
    {
      id: 7,
      title: "Certificate Course of Physical Training",
      description: "Fitness and wellness expertise for modern lifestyle",
      tags: ["Fitness", "Wellness"],
      icon: "🏋️",
      color: "red"
    },
    {
      id: 8,
      title: "Certificate Course of Sales",
      description: "Master the art of persuasion and relationship building",
      tags: ["Sales", "Communication"],
      icon: "💰",
      color: "green"
    },
    { 
      id: 9,
      title: "Certificate Course of Advertising",
      description: "Creative marketing and brand communication strategies",
      tags: ["Marketing", "Creativity"],
      icon: "📢",

      color: "yellow"
    },
    {
      id: 10,
      title: "Certificate Course of Packaging",
      description: "Design and presentation skills for product excellence",
      tags: ["Design", "Presentation"],
      icon: "🎁",
      color: "teal"
    },
    {
      id: 11,
      title: "Certificate Course of Project Preparation",
      description: "Strategic planning and execution methodologies",
      tags: ["Planning", "Execution"],
      icon: "📋",
      color: "cyan"
    },
    {
      id: 12,
      title: "Certificate Course of Written & Spoken English + Hindi",
      description: "Bilingual excellence with typing and printing skills",
      tags: ["English", "Hindi", "Typing"],
      icon: "📝",
      color: "blue"
    },
    {
      id: 13,
      title: "Certificate Course of Taxation",
      description: "Financial compliance and regulatory expertise",
      tags: ["Finance", "Compliance"],
      icon: "📑",
      color: "gray"
    },
    {
      id: 14,
      title: "Certificate Course of New & Advanced Technology",
      description: "Cutting-edge skills for the digital future",
      tags: ["Technology", "Innovation"],
      icon: "🤖",
      color: "violet"
    },
    {
      id: 15,
      title: "Certificate Course of New Ideas & Innovation",
      description: "Creative thinking and problem-solving mastery",
      tags: ["Creativity", "Innovation"],
      icon: "💡",
      color: "amber"
    },
    {
      id: 16,
      title: "Certificate Course of Psychology",
      description: "Understanding human behavior and mental processes",
      tags: ["Behavior", "Mind"],
      icon: "🧠",
      color: "rose"
    },
    {
      id: 17,
      title: "Certificate Course of Logic",
      description: "Critical thinking and analytical reasoning skills",
      tags: ["Reasoning", "Analysis"],
      icon: "⚖️",
      color: "slate"
    },
    {
      id: 18,
      title: "Certificate Course of Home Science",
      description: "Practical skills for modern home management",
      tags: ["Home", "Management"],
      icon: "🏠",
      color: "lime"
    }
  ];

  const learningOptions = {
    loop: true,
    autoplay: true,
    animationData: learningAnimation,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice'
    }
  };



  const colorClasses = {
    blue: 'from-blue-500 to-cyan-400 border-blue-200',
    emerald: 'from-emerald-500 to-teal-400 border-emerald-200',
    purple: 'from-purple-500 to-violet-400 border-purple-200',
    pink: 'from-pink-500 to-rose-400 border-pink-200',
    orange: 'from-orange-500 to-amber-400 border-orange-200',
    indigo: 'from-indigo-500 to-blue-400 border-indigo-200',
    red: 'from-red-500 to-pink-400 border-red-200',
    green: 'from-green-500 to-emerald-400 border-green-200',
    yellow: 'from-yellow-500 to-amber-400 border-yellow-200',
    teal: 'from-teal-500 to-cyan-400 border-teal-200',
    cyan: 'from-cyan-500 to-blue-400 border-cyan-200',
    gray: 'from-gray-500 to-slate-400 border-gray-200',
    violet: 'from-violet-500 to-purple-400 border-violet-200',
    amber: 'from-amber-500 to-orange-400 border-amber-200',
    rose: 'from-rose-500 to-pink-400 border-rose-200',
    slate: 'from-slate-500 to-gray-400 border-slate-200',
    lime: 'from-lime-500 to-green-400 border-lime-200'
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 py-12 px-4 mt-10 sm:px-6 lg:px-11">
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section with Animation */}
        <div className="text-center mb-16">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">


            <div className="text-left md:text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
                Certificate <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Courses</span>
              </h1>
              <div className="inline-flex items-center gap-6 px-8 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl border border-blue-200 shadow-lg">
                {/* Duration */}
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⏱️</span>
                  <div>
                    <p className="text-sm text-blue-600">Duration</p>
                    <p className="text-lg font-bold text-blue-700">6 Months per Course</p>
                  </div>
                </div>

                {/* Separator */}
                <div className="w-px h-12 bg-blue-200"></div>

                {/* Fee - Rupee symbol fix + better structure */}
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💰</span>
                  <div className="text-center">
                    <p className="text-sm text-blue-600">Fee per Course</p>
                    <p className="text-xl font-bold text-green-600">
                      {/* Reliable rupee symbol using HTML entity */}
                      4,800
                      <span className="text-sm font-normal text-gray-600 ml-1">(Full Course)</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Same fee for all certificate courses</p>
                  </div>
                </div>
              </div>
            </div>
          </div>


        </div>

        {/* Stats Banner */}
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 transition-all  duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-gradient-to-br from-blue-500  to-cyan-400 h-20 flex items-center justify-center gap-4 rounded-2xl  text-white transform hover:scale-105 transition-all duration-300">
            <div className="text-4xl font-bold mb-2">18 </div>
            <div className="text-lg">Specialized Courses</div>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-teal-400 rounded-2xl h-20 flex items-center justify-center gap-4  text-white transform hover:scale-105 transition-all duration-300">
            <div className="text-4xl font-bold mb-2">100%</div>
            <div className="text-lg">Practical Learning</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-violet-400 rounded-2xl h-20 flex items-center justify-center gap-4  text-white transform hover:scale-105 transition-all duration-300">
            <div className="text-4xl font-bold mb-2">6 Months</div>
            <div className="text-lg">Skill Mastery</div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {certificateCourses.map((course, index) => (
            <div
              key={course.id}
              className={`group relative bg-white rounded-2xl border overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-1000 transform hover:-translate-y-2 ${colorClasses[course.color]
                }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Card Number Badge */}
              <div className="absolute -top-3 -left-3 w-12 h-12  rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 text-white font-bold flex items-center justify-center text-lg shadow-lg">
                {course.id}
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="flex items-start gap-4 mb-2">
                  <div className={`text-3xl p-3 rounded-xl bg-gradient-to-br ${colorClasses[course.color]} text-white transform group-hover:rotate-12 transition-transform duration-300`}>
                    {course.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-800 transition-colors duration-300">
                      {course.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {course.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700 border border-gray-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-3 leading-relaxed"> {course.description}    </p>
                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Link to="/admission-form-certificate" className=' w-full' state={{ courseName: course.title }}>
                    <button className={`flex-1 py-2 cursor-pointer w-full rounded-xl bg-gradient-to-r ${colorClasses[course.color]} text-white font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500 hover:shadow-lg`}>
                      Enroll Now
                    </button>
                  </Link>
                  {/* <button className="px-4 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-all duration-300 transform group-hover:scale-105">
                    Details
                  </button> */}
                </div>
              </div>

              {/* Hover Effect Border */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colorClasses[course.color]} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
            </div>
          ))}
        </div>

        {/* Call to Action Section */}
        <div className={`text-center  rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white mb-16 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">

            <div>
              <h2 className="text-3xl font-bold mb-2">Transform Your Future in 6 Months</h2>


            </div>

          </div>
        </div>

        {/* Learning Journey Animation */}
        <div className="mb-12">
          <div className="flex flex-col items-center">
            <div className="w-64 h-64 mb-6">
              <Lottie options={learningOptions} height={256} width={256} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Learning Journey</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-gray-700">Weekly Live Sessions</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-gray-700">Practical Assignments</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className="text-gray-700">Industry Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <span className="text-gray-700">Certificate on Completion</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center text-gray-600">
          <p className="text-lg mb-2">🎓 <span className="font-semibold">Note:</span> All courses include spoken English enhancement</p>
          <p className="text-sm">Batch starts every month • Flexible timing • EMI options available</p>
        </div>
      </div>



      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-bounce {
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .shadow-glow {
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
        }
        
        .backdrop-blur-sm {
          backdrop-filter: blur(8px);
        }
      `}</style>
    </div>
  );
};

export default CertificateCourse;