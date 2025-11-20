import React from "react";
import Navbar from './components/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import CreateInstructor from './components/CreateInstructor';
import CreateCourse from './components/CreateCourse';
import Courses from './components/Courses';
import Enrollments from './components/Enrollments';

export default function App(){
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create-instructor" element={<CreateInstructor />} />
          <Route path="/create-course" element={<CreateCourse />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/enrollments" element={<Enrollments />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
