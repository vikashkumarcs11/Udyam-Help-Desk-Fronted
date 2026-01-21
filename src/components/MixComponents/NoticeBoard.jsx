import React from 'react';
import { Bell, Calendar, ArrowRight } from 'lucide-react'; // Optional: if you have lucide-react installed

const notices = [
  {
    id: 1,
    date: "22",
    month: "Oct",
    category: "Examination",
    color: "bg-red-500",
    title: "End Semester Examination Schedule - Autumn 2025",
    description: "The detailed timetable for all undergraduate programs has been released. Please check your student portal.",
  },
  {
    id: 2,
    date: "20",
    month: "Oct", 
    category: "Events",
    color: "bg-blue-500",
    title: "Annual Tech Symposium: Innovate 2026",
    description: "Registration is now open for the annual technology symposium. Guest speakers from Top-tier tech firms will be attending.",
  },
  {
    id: 3,
    date: "18",
    month: "Oct",
    category: "Holiday",
    color: "bg-green-500",
    title: "Mid-Term Break Announcement",
    description: "University will remain closed from Oct 25th to Oct 30th for the mid-term autumn break.",
  },
  {
    id: 4,
    date: "15",
    month: "Oct",
    category: "Placement",
    color: "bg-amber-500",
    title: "Mock Interview Sessions for Final Year Students",
    description: "Career cell is organizing mock interview drills starting next Monday. Mandatory for all placement-enrolled students.",
  },
];

const NoticeBoard = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-slate-50 min-h-screen">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-8 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="bg-[#43559d] p-2 rounded-lg text-white">
            <Bell size={24} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">University Notice Board</h2>
        </div>
        <button className="text-[#43559d] font-semibold hover:underline flex items-center gap-1 transition-all">
          View All Notices <ArrowRight size={16} />
        </button>
      </div>

      {/* Notices List */}
      <div className="space-y-4">
        {notices.map((notice) => (
          <div 
            key={notice.id} 
            className="group flex flex-col md:flex-row bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md hover:border-[#43559d]/30 transition-all duration-300"
          >
            {/* Date Block */}
            <div className="flex flex-col items-center justify-center bg-slate-100 group-hover:bg-[#43559d] group-hover:text-white transition-colors duration-300 w-full md:w-24 py-4">
              <span className="text-2xl font-black leading-none">{notice.date}</span>
              <span className="text-sm font-bold uppercase tracking-wider">{notice.month}</span>
            </div>

            {/* Content Block */}
            <div className="flex-1 p-5 relative">
              {/* Category Tag */}
              <div className="flex items-center gap-2 mb-2">
                <span className={`h-2 w-2 rounded-full ${notice.color}`}></span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {notice.category}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-800 group-hover:text-[#43559d] transition-colors mb-2">
                {notice.title}
              </h3>
              
              <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                {notice.description}
              </p>
            </div>

            {/* Action Side */}
            <div className="p-5 flex items-center justify-end md:border-l border-slate-50">
              <button className="p-2 rounded-full bg-slate-50 text-slate-400 group-hover:bg-[#43559d]/10 group-hover:text-[#43559d] transition-all">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Links / Footer Note */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-lg border border-slate-200 text-center">
          <Calendar className="mx-auto mb-2 text-slate-400" size={20} />
          <span className="text-xs font-semibold text-slate-500 uppercase">Academic Calendar</span>
        </div>
        <div className="p-4 bg-white rounded-lg border border-slate-200 text-center">
          <span className="text-xs font-semibold text-slate-500 uppercase">Download Forms</span>
        </div>
        <div className="p-4 bg-white rounded-lg border border-slate-200 text-center">
          <span className="text-xs font-semibold text-slate-500 uppercase">Exam Portal</span>
        </div>
      </div>
    </div>
  );
};

export default NoticeBoard;