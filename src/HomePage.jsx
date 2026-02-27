import React from 'react'
import Hero from './components/Hero'
import TheAnaryaAdvantage from './components/MixComponents/TheAnaryaAdvantage'
import ExploreCourses from './components/ExploreCourses/ExploreCourses'
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import MainDivNotice from './components/HomePageNotice/MainDivNotice';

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
      <Hero />
      <MainDivNotice />
      <TheAnaryaAdvantage />
      <ExploreCourses />
    </>
  )
}

export default HomePage