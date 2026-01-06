//  client/src/App.jsx 
import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Editor from './pages/Editor';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import Trending from './pages/Trending';
import Following from "./pages/Following";
import Navbar from './components/Navbar';
import Header from "./components/Header";

function App() {
  return (
    <div className="app-container bg-dark text-white min-vh-100">
      {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pen" element={<Editor />} />
        <Route path="/pen/:id" element={<Editor />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/trending" element={<Trending />} />
         <Route path="/following" element={<Following />} />
         <Route path="/profile" element={<Profile />} />
           <Route path="/navbar" element={<Navbar />} />
      </Routes>
    </div>
  );
}

export default App;
