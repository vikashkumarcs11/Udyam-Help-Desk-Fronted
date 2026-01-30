import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import Anaryalogo from "../assets/logo/LogoforFooter2.png";

const navItems = [
  { name: "Course", path: "/#explore-courses" },
  { name: "Online Classes", path: "/Online-Classes" },
];

const dropdownItems = {
 About: [
    { name: "About University", path: "/about-university#about-university" },
    { name: "Vision & Mission", path: "/about-university#vision-mission" },
    { name: "Rules & Regulations", path: "/about-university#rules-regulations" },
    
    { name: "Institutional Development Plan", path: "/about-university#institutional-development-plan" },
  ],
  "Leadership & Governance": [
    { name: "  Vice Chancellor", path: "/leadship-gorvernance" },
    { name: "Registrar", path: "/leadship-gorvernance" },
    { name: "Finance Officer", path: "/leadship-gorvernance" },
    { name: "Controller of Examinations", path: "/leadship-gorvernance" },
    { name: "Academic Leadership (HoDs)", path: "/leadship-gorvernance" },
    { name: "Governing Body", path: "/leadship-gorvernance" },
  ],

  Gallery: [
    { name: "Photo Gallery", path: "/gallery/photos" },
    { name: "News Gallery", path: "/gallery/photos" },
  ],

  Notices: [
    { name: "Announcements", path: "/notice-board?type=Announcements" },
    { name: "Newsletters", path: "/notice-board?type=Newsletters" },
    { name: "Recent News", path: "/notice-board?type=Recent News" },
    { name: "Job Openings", path: "/notice-board?type=Job Openings" },
    { name: "International", path: "/notice-board?type=International" },
  ],
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const classlistMobile = ({ isActive }) =>
    `block px-5 py-4 rounded-xl text-lg font-medium transition-all
     ${isActive ? "bg-red-600 text-white" : "text-white hover:bg-red-700/70"}`;

  return (
    <nav className="bg-[#1800ad] text-white shadow-2xl sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div className="bg-red-700 py-2 text-center text-sm md:text-base font-medium">
        <span>Admission Enquiry Contact & WhatsApp Number: </span>
        <a
          href="https://wa.me/919473387603"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold hover:text-yellow-300 transition-colors"
        >
          {" "}
          +91 94733 87603
        </a>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 ">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-4 group">
            <img
              src={Anaryalogo}
              alt="Anarya Logo"
              className="h-14 w-auto transition-transform duration-300 group-hover:scale-110"
            />
            <div className="flex flex-col">
              <span className="text-3xl md:text-4xl font-extrabold tracking-tight">
                ANARYA
              </span>
              <span className="text-xs md:text-sm font-light tracking-widest uppercase">
                {" "}
                Open University{" "}
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-2">
            {["About", "Leadership & Governance", "Gallery", "Notices"].map(
              (title) => (
                <div key={title} className="relative group">
                  <button className="px-5 py-3 rounded-lg text-base font-medium transition-all duration-300 group-hover:bg-red-600/80 group-hover:shadow-lg group-hover:scale-105 flex items-center gap-1">
                    {title}{" "}
                    <svg
                      className="w-4 h-4 transition-transform group-hover:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  <div
                    className="absolute left-0 mt-2 w-64 bg-white/95 backdrop-blur-md text-gray-900 rounded-xl shadow-2xl  opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 
                             transform scale-95 group-hover:scale-100 origin-top overflow-hidden border border-gray-200"
                  >
                    <ul className="py-2">
                      {dropdownItems[title].map((subItem) => (
                        <li key={subItem.name}>
                          <Link
                            to={subItem.path}
                            className="block px-6 py-3 text-base font-medium hover:bg-red-50 hover:text-red-700 hover:translate-x-2 transition-all     duration-200 flex items-center gap-2"
                          >
                            <span className="w-2 h-2 bg-red-600 rounded-full opacity-0 group-hover:opacity-100" />
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ),
            )}

            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({
                  isActive,
                }) => `px-5 py-3 rounded-lg text-base font-medium hover:bg-red-600 text-white shadow-md transition-all duration-300
                 `}
              >
                {" "}
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-white hover:bg-red-700 focus:outline-none"
          >
            {isOpen ? (
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}

      <div
        className={`lg:hidden transition-all duration-500 overflow-hidden
          ${isOpen ? "max-h-screen py-6" : "max-h-0"}
          bg-[#1800ad]/95 border-t border-red-700`}
      >
        <div className="px-4 space-y-3">
          <NavLink
            to="/about-university"
            className={classlistMobile}
            onClick={() => setIsOpen(false)}
          >
            About University
          </NavLink>

          <NavLink
            to="/Online-Classes"
            className={classlistMobile}
            onClick={() => setIsOpen(false)}
          >
            Online Classes
          </NavLink>

          <NavLink
            to="/gallery/photos"
            className={classlistMobile}
            onClick={() => setIsOpen(false)}
          >
            Gallery
          </NavLink>

          <NavLink
            to="/notice-board?type=Announcements"
            className={classlistMobile}
            onClick={() => setIsOpen(false)}
          >
           Notice Board
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
