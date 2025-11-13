import React, { useState } from'react';
import { Link } from 'react-router-dom'; // 👈 React Router Link component import kiya
import "./Header.css";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleMenuToggle = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Note: Scroll-to-section links (like #about, #contact) ko <a> hi rehne diya hai 
    // taki woh current page par scroll karein. Agar aap unhe bhi Link use karna chahte hain, 
    // toh aapko scroll behavior manually handle karna padega (jaise useLocation/useEffect se).
    // Filhal, yahi setup UI/UX ke liye best hai.
    
    return (
        // Header ko fixed position dene ke liye className ka use karein
        <header className="header-container"> 
            <div className="header">
                
                {/* 1. Mobile Menu Toggle Button (Left in Mobile View) */}
                <button 
                    className="menu-toggle-btn mobile-only" 
                    onClick={handleMenuToggle}
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? (
                        <i className="fa-solid fa-xmark"></i>
                    ) : (
                        <i className="fa-solid fa-bars"></i>
                    )}
                </button>

                {/* 2. Logo/Name Section (Center in Mobile View) */}
                <div className="logo-container">
                    {/* 🚨 Home button/logo ko Link to="/" se replace kiya */}
                    <Link to="/" className="nav-logo" onClick={() => setIsMenuOpen(false)}>
                        CodeUpAjay
                    </Link>
                </div>
                
                {/* 3. Navigation Menu (Desktop/Toggle View) */}
                <nav className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
                    <ul className="nav-list" onClick={() => setIsMenuOpen(false)}>
                        
                        {/* 🚨 Home link ko Link to="/" se replace kiya */}
                        <li className="nav-item"><Link to="/" className="nav-link">Home</Link></li>
                        
                        {/* Baaki links ko Anchor tag rehne diya hai for smooth scrolling */}
                        <li className="nav-item"><a href="#about" className="nav-link">About</a></li>
                        <li className="nav-item"><a href="#experience" className="nav-link">Experience</a></li>
                        <li className="nav-item"><a href="#projects" className="nav-link">Projects</a></li>
                        <li className="nav-item"><a href="#skills" className="nav-link">Skills</a></li>
                        <li className="nav-item"><a href="#contact" className="nav-link contact-btn">Contact</a></li>
                    </ul>
                </nav>

                {/* 4. Profile Icon Link (Right in Mobile View) */}
                <Link 
                    to="/profile" // 🚨 Yeh woh route hai jo ProfilePage show karega
                    className="profile-icon-link" 
                    aria-label="View Detailed Profile"
                    onClick={() => setIsMenuOpen(false)} // Mobile menu close ho jaaye
                >
                    <i className="fa-solid fa-user-tie"></i> 
                </Link>

            </div>
        </header>
    );
};

export default Header;