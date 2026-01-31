import { useState } from 'react'
import './App.css'
import React from 'react'
import Home from './pages/Home'
import Signup from './components/Signup'
import Signin from './components/Signin'
import { Route, Routes } from 'react-router-dom'
import AdminDashboard from './pages/AdminDashboard'
import EmployeeDashboard from './pages/EmployeeDashboard'


function App() {
 

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup/>}></Route>
        <Route path="/signin" element={<Signin/>}></Route>
        <Route path="/admin" element={<AdminDashboard/>}></Route>
        <Route path="/employee" element={<EmployeeDashboard/>}></Route>
      </Routes>
    </>
  )
}

export default App
