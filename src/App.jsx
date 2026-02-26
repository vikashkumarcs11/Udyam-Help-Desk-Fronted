import React from 'react'
import './App.css';
import ScrollToTop from './components/api/ScrollToTop';
import Router from './components/router/Router';
import axios from 'axios'
import { Toaster } from "react-hot-toast";
import "./i18n"
const App = () => {

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <ScrollToTop />
      <Router />
    </>
  )
}

export default App