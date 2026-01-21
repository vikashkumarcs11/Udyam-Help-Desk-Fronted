import React from 'react'
import './App.css';
import ScrollToTop from './components/api/ScrollToTop';
import Router from './components/router/Router';
import Sidebar from './components/Admin/Sidebar';


const App = () => {
  return (
    <>


      <ScrollToTop />
      <Router /> 

     
    </>
  )
}

export default App