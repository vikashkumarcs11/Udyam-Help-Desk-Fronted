import React from 'react'
import './App.css';

import Router from './components/router/Router';

import { Toaster } from "react-hot-toast";

const App = () => {

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <Router />
    </>
  )
}

export default App