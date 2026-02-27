import React from 'react';

const AllBlogsList = () => {
  // Demo blog posts for ANARYA Open University
  const blogs = [
    {
      id: 1,
      title: "How Open and Distance Learning is Transforming Education in Bihar",
      description: "ANARYA Open University is making quality higher education accessible to every corner of Bihar. Discover how flexible learning, online classes, and regional study centres are changing lives.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      date: "February 20, 2026",
      readTime: "5 min read",
      slug: "/blog/open-distance-learning-bihar",
    },
    {
      id: 2,
      title: "Benefits of Skill-Based Courses in Today's Job Market",
      description: "From computer applications to entrepreneurship and digital marketing — ANARYA's skill-oriented programs help students become job-ready. Read success stories of our alumni.",
      image: "https://images.unsplash.com/photo-1557426272-fc91fdb8f385?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      date: "February 10, 2026",
      readTime: "6 min read",
      slug: "/blog/skill-based-courses-job-market",
    },
    {
      id: 3,
      title: "How to Balance Work, Family and Online Studies",
      description: "Many of our students are working professionals or homemakers. Learn practical time management tips, study techniques, and how ANARYA's flexible system supports lifelong learning.",
      image: "https://images.unsplash.com/photo-1516979187457-637a1ec45b07?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      date: "January 25, 2026",
      readTime: "4 min read",
      slug: "/blog/balance-work-family-studies",
    },
    {
      id: 4,
      title: "The Role of Nodal Centres in Open University Education",
      description: "ANARYA's nodal centres across Bihar provide counseling, exam support, and practical classes. Understand how these centres make distance education more effective and personal.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      date: "January 12, 2026",
      readTime: "7 min read",
      slug: "/blog/role-of-nodal-centres",
    },
    {
      id: 5,
      title: "Why Choose ANARYA Open University for Your Degree?",
      description: "Affordable fees, UGC-recognized degrees, wide range of courses, and learner support — explore what makes ANARYA the best choice for open and distance education in Bihar.",
      image: "https://images.unsplash.com/photo-1491841651911-c44c30c34548?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      date: "December 30, 2025",
      readTime: "5 min read",
      slug: "/blog/why-choose-anarya",
    },
    {
      id: 6,
      title: "Upcoming Examinations & Preparation Tips",
      description: "Get the latest exam schedule, important dates, and effective preparation strategies shared by ANARYA toppers. Stay ahead with our expert guidance.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      date: "December 15, 2025",
      readTime: "6 min read",
      slug: "/blog/upcoming-exams-preparation-tips",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-indigo-900 mb-4">
            ANARYA Blog
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Latest news, student success stories, exam updates, and learning tips from ANARYA Open University
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-45 md:h-45 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  loading="lazy"
                />
               
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-grow">
                {/* <div className="flex items-center text-sm text-gray-500 mb-3">
                  <time dateTime={blog.date}>{blog.date}</time>
                  <span className="mx-2">•</span>
                  <span>{blog.readTime}</span>
                </div> */}

                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 line-clamp-2 hover:text-indigo-700 transition-colors">
                  {blog.title}
                </h3>

                <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                  {blog.description}
                </p>

                <a
                  href={blog.slug}
                  className="inline-flex items-center text-indigo-600 font-medium hover:text-indigo-800 transition group mt-auto"
                >
                  Read Full Article
                  <svg
                    className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

       
      </div>
    </section>
  );
};

export default AllBlogsList;