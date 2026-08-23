import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// react-router-dom
import { Routes, Route, Navigate } from 'react-router-dom'

// Layout
import MainLayout from './layout/MainLayout'

// pages
import Home from './page/Home'
import UserManagement from './page/UserManagement'
import ClassManagement from './page/ClassManagement'
import Login from './page/Login'
// components
import UserTable from './components/UserTable'
import TeacherTable from './components/TeacherTable'
import StudentTable from './components/StudentTable'
import ProtectedRoute from './components/ProtectedRoute'


function App() {

  return (
    <Routes>
      <Route index element={<Navigate to="/login" replace />} />
      <Route path='/login' element={<Login />} />
      <Route element={<ProtectedRoute />} >
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/Home" replace />} />
          <Route path='/Home' element={<Home />} />
          <Route path="ClassMS" element={<ClassManagement />} />

          <Route path="UserMS" element={<UserManagement />}>
            <Route index element={<Navigate to="all" replace />} />
            <Route path="all" element={<UserTable />} />
            <Route path="Teacher" element={<TeacherTable />} />
            <Route path="Student" element={<StudentTable />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  )
}

export default App
