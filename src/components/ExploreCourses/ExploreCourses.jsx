import React from 'react'
import { motion } from 'framer-motion'

const ExploreCourses = () => {
  const courseCategories = [
    {
      id: 1,
      title: "Undergraduate Degrees",
  
      courses: [
        "Bachelor of Arts (BA)",
        "Bachelor of Commerce (B.Com)",
        "Bachelor of Science (B.Sc)",
        "Bachelor of Business Administration (BBA)",
        "Bachelor of Education (B.Ed)",
        "Bachelor of Social Work (BSW)",
        "Bachelor of Physical Education (B.P.Ed)"
      ],
      color: "from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      textColor: "text-blue-700"
    },
    {
      id: 2,
      title: "Diploma & Certificate",
     
      courses: [
        "Web Design & Development",
        "Fashion Design",
        "Photography",
        "Medical Lab Technology (DMLT)",
        "Nursing",
        "Radiography & Imaging Technology",
        "Physiotherapy",
        "Hotel Management",
        "Business Administration"
      ],
      color: "from-green-50 to-green-100",
      borderColor: "border-green-200",
      textColor: "text-green-700"
    },
    {
      id: 3,
      title: "Postgraduate Degrees",
     
      courses: [
        "Master of Arts (MA)",
        "Master of Commerce (M.Com)",
        "Master of Science (M.Sc)",
        "Master of Business Administration (MBA)",
        "Master of Education (M.Ed)",
        "Master of Social Work (MSW)",
        "Master of Physical Education (M.P.Ed)"
      ],
      color: "from-purple-50 to-purple-100",
      borderColor: "border-purple-200",
      textColor: "text-purple-700"
    },
    {
      id: 4,
      title: "Medical Degrees",
  
      courses: [
        "MBBS – Doctor (Allopathy)",
        "BDS – Dental Doctor",
        "BAMS – Ayurvedic Doctor",
        "BHMS – Homeopathy Doctor",
        "BUMS – Unani Doctor",
        "BNYS – Naturopathy & Yoga Doctor",
        "BVSc & AH – Veterinary Doctor"
      ],
      color: "from-red-50 to-red-100",
      borderColor: "border-red-200",
      textColor: "text-red-700"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
      transition: {
        type: "spring",
        stiffness: 200
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8" id="explore-courses">
      <div className="mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore <span className="text-blue-600">Courses</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">   Discover a wide range of academic programs and professional courses designed to shape your future </p>
        </motion.div>

        {/* Course Cards Grid */}
        <motion.div    variants={containerVariants}
          initial="hidden" animate="visible"   className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 "
        >
          {courseCategories.map((category, index) => (
            <motion.div        key={category.id}  variants={cardVariants}
              whileHover="hover" className={`relative rounded-2xl border ${category.borderColor} bg-gradient-to-br ${category.color} p-6 transition-all duration-300 overflow-hidden`}
            >
              {/* Floating background decoration */}
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-white/20 blur-xl" />
              
              {/* Header */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className={`text-2xl font-bold ${category.textColor}`}>     {category.title}   </h3>
                    
                  </div>
                  <motion.span      initial={{ rotate: 0 }}whileHover={{ rotate: 180 }}className={`text-4xl font-bold ${category.textColor}/20`} >
                    {index + 1}
                  </motion.span>
                </div>

                {/* Courses List */}
                <motion.ul        variants={containerVariants}         className="space-y-3 mt-6"         >
                  {category.courses.map((course, i) => (
                    <motion.li              key={i}        variants={itemVariants} transition={{ delay: i * 0.05 }}     className="flex items-start group"      >
                      <motion.svg 
                        className={`w-5 h-5 mt-1 mr-3 ${category.textColor} flex-shrink-0`}
                        fill="currentColor"   viewBox="0 0 20 20"      whileHover={{ scale: 1.2 }}      >
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </motion.svg>
                      <span className="text-gray-800 group-hover:text-gray-900 transition-colors">
                        {course}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* View More Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`mt-8 w-full py-3 px-4 rounded-xl bg-white/80 ${category.textColor} font-semibold border ${category.borderColor} hover:bg-white transition-all`}
                >
                  Explore All Courses
                </motion.button>
              </div>

              {/* Animated border effect */}
              <motion.div 
                className="absolute inset-0 border-2 border-transparent rounded-2xl"
                animate={{
                  borderColor: ["transparent", category.textColor, "transparent"],
                }}
                transition={{           duration: 3,
                  repeat: Infinity,  repeatType: "reverse"
                }}
              />
            </motion.div>
          ))}
        </motion.div>

       
      </div>
    </div>
  )
}

export default ExploreCourses