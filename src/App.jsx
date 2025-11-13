// src/App.jsx - Final Structure with Routing

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Components
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer'; // Assuming Footer is now in components

// Main Page Sections
import Hero from './pages/Hero/Hero';
import About from './pages/About/About';
import Skills from './pages/Skills/Skills';
import Projects from './pages/Projects/Projects';
import Experience from './pages/Experience/Experience';
import Contact from './pages/Contact/Contact';

// Single Profile Page
import ProfilePage from './pages/ProfilePage/ProfilePage'; // <-- ProfilePage

import './App.css'; 

// Component to hold the main portfolio (Home Page) sections
const MainPortfolio = () => (
  <>
    <Hero />
    <About />
    {/* <Skills />  */}
    <Projects /> 
    <Experience />
    <Contact /> 
  </>
);

function App() {
  return (
    <Router>
      <div className="App">
        {/* Header will be visible on ALL pages (fixed at the top) */}
        <Header /> 

        <main>
          <Routes>
            {/* Route 1: Main Portfolio Page (Path: /) */}
            <Route path="/" element={<MainPortfolio />} /> 

            {/* Route 2: Single Profile Page (Path: /profile) */}
            <Route path="/profile" element={<ProfilePage />} />
            
            {/* Aap chahen toh yahan aur pages bhi add kar sakte hain */}
            
          </Routes>
        </main>
        
        {/* Footer will also be visible on ALL pages (Footer ko aap MainPortfolio component mein bhi rakh sakte hain, but fixed layout ke liye yahan sahi hai) */}
        <Footer /> 
      </div>
    </Router>
  );
}

export default App;