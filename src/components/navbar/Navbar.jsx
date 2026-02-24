import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import Anaryalogo from "../assets/logo/LogoforFooter2.png";

const dropdownItems = {
  About: [
    { name: "About University", path: "/about-university#about-university" },
    { name: "Vision & Mission", path: "/about-university#vision-mission" },
    { name: "Rules & Regulations", path: "/about-university#rules-regulations" },
    { name: "Institutional Development Plan", path: "/about-university#institutional-development-plan" },
  ],
  "Leadership & Governance": [
    { name: "Vice Chancellor", path: "/leadership-governance#vice-chancellor" },
    { name: "Registrar", path: "/leadership-governance#registrar" },
    { name: "Finance Officer", path: "/leadership-governance#finance-officer" },
    { name: "Controller of Examinations", path: "/leadership-governance#controller-examinations" },
    { name: "Academic Leadership (HoDs)", path: "/leadership-governance#hods" },
    { name: "Governing Body", path: "/leadership-governance#governing-body" },
  ],
  Gallery: [
    { name: "Photo Gallery", path: "/gallery/photos" },
    { name: "News Gallery", path: "/gallery/news" },
  ],
  Notices: [
    { name: "Announcements", path: "/notice-board?type=Announcements" },
    { name: "Newsletters", path: "/notice-board?type=Newsletters" },
    { name: "Recent News", path: "/notice-board?type=Recent%20News" },
    { name: "Job Openings", path: "/notice-board?type=Job%20Openings" },
    { name: "International", path: "/notice-board?type=International" },
  ],
};

const primarySingleItems = [
  { name: "Home", path: "/" },
  { name: "Course", path: "/#explore-courses" },
  { name: "Online Classes", path: "/Online-Classes" },
];

const secondaryItems = [
  { name: "Nodal Centre", path: "/nodal-centre" },
  { name: "Student Corner", path: "/student-corner" },
  { name: "Latest News", path: "/notice-board?type=Newsletters" },
  { name: "Blog", path: "/blog" },
  { name: "Admission Form", path: "/admission-form-certificate" },
];

const dropdownTitles = ["About", "Leadership & Governance", "Gallery", "Notices"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMobileSection, setOpenMobileSection] = useState(null);
  const location = useLocation();

  const toggleMobileMenu = () => setIsOpen(!isOpen);
  const closeMobileMenu = () => setIsOpen(false);
const prevScrollY = useRef(0);
const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  useEffect(() => {
  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    // Agar 50px se kam scroll kiya hai toh hamesha dikhao (Top of the page)
    if (currentScrollY < 50) {
      setShowNavbar(true);
    } 
    // Agar user NICHE scroll kar raha hai (Down) -> Hide
    else if (currentScrollY > lastScrollY) {
      setShowNavbar(false);
    } 
    // Agar user UPAR scroll kar raha hai (Up) -> Show
    else if (currentScrollY < lastScrollY) {
      setShowNavbar(true);
    }

    setLastScrollY(currentScrollY);
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  return () => window.removeEventListener("scroll", handleScroll);
}, [lastScrollY]); // lastScrollY ko dependency mein rakhein





  const toggleMobileSection = (section) => {
    setOpenMobileSection(openMobileSection === section ? null : section);
  };

  // Shared classes
  const desktopLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-xl text-base font-medium transition-all duration-300 hover:bg-red-600/70 ${isActive ? " text-white " : "text-white hover:bg-red-600/70 hover:scale-105"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block w-full text-left px-6 py-4 rounded-xl text-lg font-medium transition-all ${isActive ? "bg-red-600 text-white" : "text-white hover:bg-red-700/70"
    }`;

  const isDropdownActive = (title) => {
    const paths = dropdownItems[title].map((item) => item.path.split("#")[0]);
    return paths.some((p) => location.pathname === p);
  };

  return (
   // Nav tag ki classes mein 'fixed' add karein
<nav
  className={`fixed top-0 w-full z-50 bg-[#1800ad] text-white shadow-2xl transition-transform duration-300 ${
    showNavbar ? "translate-y-0" : "-translate-y-full"
  }`}
>

      {/* Top Contact Bar */}
      <div className="bg-red-700 py-3 text-center text-[13px] md:text-base font-medium ">
        <span>Admission Enquiry Contact & WhatsApp Number: </span>
        <a
          href="https://wa.me/919473387603"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold hover:text-yellow-300 transition-colors"
        >
          +91 94733 87603
        </a>
      </div>

      {/* Main Navbar Container */}
      <div className="  px-5">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-col gap-4 group  ">
            <div className="flex items-center ">
              <img
                src={Anaryalogo}
                alt="Anarya Logo"
                className="h-20 w-auto  transition-transform duration-300 group-hover:scale-110"
              />
              <div className="flex flex-col mt-5 md:mt-2 ">
                <span className="text-4xl md:text-5xl font-extrabold tracking-tight">ANARYA</span>
                <span className="text-sm md:text-lg font-light tracking-widest uppercase">
                  Open University
                </span>

              </div>
            </div>
            <p className="uppercase text-xs sm:text-lg font-bold  tracking-[0.3em] md:tracking-[0.1em]   absolute mt-19 ">  education for owner   </p>

          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex flex-col z-50 gap-2 w-6/8">

            {/* Primary Row */}
            <div className="flex items-center gap-2">
              {primarySingleItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={desktopLinkClass}
                >
                  {item.name}
                </NavLink>
              ))}

              {dropdownTitles.map((title) => (
                <div key={title} className="relative group ">
                  <button
                    className={`px-2 py-3 rounded-xl text-base font-medium flex items-center gap-1 transition-all duration-300 group-hover:bg-red-600/70 group-hover:scale-105 ${isDropdownActive(title) ? "bg-red-600 shadow-lg" : ""
                      }`}
                  >
                    {title}
                    <svg
                      className="w-4 h-4 transition-transform group-hover:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-64 bg-white/95  backdrop-blur-md text-gray-900 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 scale-95 group-hover:scale-100 origin-top border border-gray-200">
                    <ul className="py-3">
                      {dropdownItems[title].map((subItem) => (
                        <li key={subItem.name}>
                          <Link
                            to={subItem.path}
                            className="block px-6 py-3 text-base font-medium hover:bg-red-50 hover:text-red-700 w-60 hover:translate-x-2 transition-all duration-200 flex items-center gap-2"
                          >
                            <span className="w-2 h-2 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                            {subItem.name.trim()}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Secondary Row */}
            <div className="flex items-center gap-3 pt-2 border-t border-white/20">
              {secondaryItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={desktopLinkClass}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-3 rounded-md text-white hover:bg-red-700/70 focus:outline-none transition"
          >
            {isOpen ? (
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-500 ease-in-out overflow-hidden bg-[#1800ad]/98 ${isOpen ? "max-h-screen py-8" : "max-h-0"
          }`}
      >
        <div className="px-6 space-y-2">
          {/* Primary Single Items */}
          {primarySingleItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={mobileLinkClass}
              onClick={closeMobileMenu}
            >
              {item.name}
            </NavLink>
          ))}

          {/* Dropdown Sections (Collapsible) */}
          {dropdownTitles.map((title) => (
            <div key={title}>
              <button
                onClick={() => toggleMobileSection(title)}
                className="w-full flex justify-between items-center px-6 py-4 rounded-xl text-lg font-medium hover:bg-red-700/70 transition-all"
              >
                <span>{title}</span>
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${openMobileSection === title ? "rotate-180" : ""
                    }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openMobileSection === title && (
                <div className="pl-8 space-y-1 pb-2">
                  {dropdownItems[title].map((subItem) => (
                    <Link
                      key={subItem.name}
                      to={subItem.path}
                      onClick={closeMobileMenu}
                      className="block py-3 text-base font-medium text-white/90 hover:text-white hover:translate-x-2 transition-all"
                    >
                      {subItem.name.trim()}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Secondary Items */}
          <div className="border-t border-white/30 pt-4 mt-4 space-y-2">
            {secondaryItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={mobileLinkClass}
                onClick={closeMobileMenu}
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}