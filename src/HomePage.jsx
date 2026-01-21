import React from 'react'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import Hero from './components/Hero'
import TheAnaryaAdvantage from './components/MixComponents/TheAnaryaAdvantage'
import ExploreCourses from './components/ExploreCourses/ExploreCourses'
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ScrollToTop from "./components/api/ScrollToTop";
const HomePage = () => {

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);
  return (
    <>

      <Navbar />
      <Hero />
      <TheAnaryaAdvantage />
      <ExploreCourses />
      <Footer />

    </>
  )
}

export default HomePage