
import React, { useState, useEffect } from 'react'
import './Navbar.css'
function Navbar() {
    const [currentDateTime, setCurrentDateTime] = useState('')
    useEffect(() => {
        const updateDateTime = () => {
          const now = new Date()
          const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          }
          const dateStr = now.toLocaleDateString('hi-IN', options)
          setCurrentDateTime(dateStr)
        }
        
        updateDateTime()
        const interval = setInterval(updateDateTime, 1000)
        return () => clearInterval(interval)
      }, [])

    return (
        <div className="header-container">
          {/* Top Header Bar - Dark Blue */}
          <div className="top-header">
            <div className="top-header-left">
              <span>{currentDateTime}</span>
            </div>
            <div className="top-header-right">
              <button className="header-btn">Jal Jeevan Mission UP Dashboard</button>
              <button className="header-btn">Jal Nigam Portal Login</button>
              <button className="header-btn">Progress Report For UP Jal Nigam Old Scheme</button>
            </div>
          </div>
    
          {/* Main Banner Section */}
          <div className="main-banner">
            <div className="banner-left">
              <div className="logo-container">
                <svg className="logo" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <radialGradient id="logoGradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#87CEEB" stopOpacity="1"/>
                      <stop offset="100%" stopColor="#1D357F" stopOpacity="1"/>
                    </radialGradient>
                    <path id="topArc" d="M 30 100 A 70 70 0 0 1 170 100"/>
                    <path id="bottomArc" d="M 170 100 A 70 70 0 0 1 30 100"/>
                  </defs>
                  
                  {/* Gradient Circle Background */}
                  <circle cx="100" cy="100" r="95" fill="url(#logoGradient)" stroke="#1D357F" strokeWidth="2"/>
                  
                  {/* Top Arc Text - White */}
                  <text fill="white" fontSize="11" fontFamily="Arial, sans-serif" fontWeight="bold">
                    <textPath href="#topArc" startOffset="50%" textAnchor="middle">
                      उत्तर प्रदेश जल निगम (ग्रामीण)
                    </textPath>
                  </text>
                  
                  {/* Bottom Arc Text - White */}
                  <text fill="white" fontSize="12" fontFamily="Arial, sans-serif" fontWeight="bold">
                    <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
                      जलम् जीवनम्
                    </textPath>
                  </text>
                  
                  {/* Center Water Droplet - Dark Blue */}
                  <path d="M 100 75 Q 90 95 100 115 Q 110 95 100 75" fill="#1D357F"/>
                  <path d="M 100 75 L 95 85 L 100 90 L 105 85 Z" fill="#1D357F" opacity="0.7"/>
                  
                  {/* Left Fish - Golden Yellow */}
                  <g transform="translate(55, 90) rotate(-20)">
                    <ellipse cx="0" cy="0" rx="12" ry="5" fill="#FFD700"/>
                    <path d="M -8 -2 Q -12 -4 -14 -2 Q -12 0 -8 2" fill="#FFD700"/>
                    <path d="M 8 -2 Q 12 -4 14 -2" stroke="#FFB800" strokeWidth="1.5" fill="none"/>
                    <path d="M 8 2 Q 12 4 14 2" stroke="#FFB800" strokeWidth="1.5" fill="none"/>
                    <circle cx="-4" cy="-1" r="1" fill="#1D357F"/>
                    <path d="M -2 -3 L 0 -4 L 2 -3" stroke="#FFB800" strokeWidth="0.5" fill="none"/>
                    <path d="M -2 3 L 0 4 L 2 3" stroke="#FFB800" strokeWidth="0.5" fill="none"/>
                  </g>
                  
                  {/* Right Fish - Golden Yellow */}
                  <g transform="translate(145, 90) rotate(20)">
                    <ellipse cx="0" cy="0" rx="12" ry="5" fill="#FFD700"/>
                    <path d="M 8 -2 Q 12 -4 14 -2 Q 12 0 8 2" fill="#FFD700"/>
                    <path d="M -8 -2 Q -12 -4 -14 -2" stroke="#FFB800" strokeWidth="1.5" fill="none"/>
                    <path d="M -8 2 Q -12 4 -14 2" stroke="#FFB800" strokeWidth="1.5" fill="none"/>
                    <circle cx="4" cy="-1" r="1" fill="#1D357F"/>
                    <path d="M 2 -3 L 0 -4 L -2 -3" stroke="#FFB800" strokeWidth="0.5" fill="none"/>
                    <path d="M 2 3 L 0 4 L -2 3" stroke="#FFB800" strokeWidth="0.5" fill="none"/>
                  </g>
                </svg>
              </div>
              <div className="title-section">
                <h1 className="english-title">UTTAR PRADESH JAL NIGAM (RURAL)</h1>
                <h2 className="hindi-title">उत्तर प्रदेश जल निगम (ग्रामीण)</h2>
              </div>
            </div>
    
            <div className="banner-middle">
              <div className="contact-pill">
                <div>लैंडलाइन न0:- 0522-4063542</div>
                <div>ई-मेल:- mdupjng@gmail.com</div>
              </div>
            </div>
    
            <div className="banner-right">
              <div className="app-download">
                <div className="phone-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="5" y="2" width="14" height="20" rx="2" fill="white"/>
                    <path d="M12 18h.01" stroke="#5FBDEB" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M8 2v2h8V2" fill="#5FBDEB"/>
                  </svg>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="download-arrow">
                    <path d="M12 5v14M12 5l4 4M12 5l-4 4" stroke="#5FBDEB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="download-text">Download the app</span>
              </div>
              <div className="state-emblem">
                <svg width="80" height="80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#666" strokeWidth="2"/>
                  <path d="M 50 20 Q 35 35 50 50 Q 65 35 50 20" fill="#666"/>
                  <ellipse cx="40" cy="45" rx="4" ry="8" fill="#666" transform="rotate(-20 40 45)"/>
                  <ellipse cx="60" cy="45" rx="4" ry="8" fill="#666" transform="rotate(20 60 45)"/>
                  <path d="M 30 60 Q 50 70 70 60" stroke="#666" strokeWidth="2" fill="none"/>
                </svg>
              </div>
            </div>
          </div>
    
          {/* Navigation Bar - Orange */}
          <div className="navigation-bar">
            <a href="#" className="nav-link active">HOME</a>
            <a href="#" className="nav-link">INTRODUCTION</a>
            <a href="#" className="nav-link">
              DEPARTMENTS
              <span className="dropdown-arrow">▾</span>
            </a>
            <a href="#" className="nav-link">UNITS/DIVISIONS</a>
            <a href="#" className="nav-link">
              SERVICES
              <span className="dropdown-arrow">▾</span>
            </a>
            <a href="#" className="nav-link">
              GALLERY
              <span className="dropdown-arrow">▾</span>
            </a>
            <a href="#" className="nav-link">E-BOOK</a>
            <a href="#" className="nav-link">
              ORDERS/CIRCULARS
              <span className="dropdown-arrow">▾</span>
            </a>
            <a href="#" className="nav-link">E-CITIZEN</a>
            <a href="#" className="nav-link">
              DOWNLOADS
              <span className="dropdown-arrow">▾</span>
            </a>
            <a href="#" className="nav-link">
              JAL SAMADHAN
              <span className="dropdown-arrow">▾</span>
            </a>
            <a href="#" className="nav-link">
              CONTACT
              <span className="dropdown-arrow">▾</span>
            </a>
          </div>
        </div>
      )
}

export default Navbar