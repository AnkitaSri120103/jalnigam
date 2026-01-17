import React, { useState, useEffect } from 'react'
import './Footer.css'


function Footer() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const visitorCount = '01875776'

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 2)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const logos = [
    { id: 1, name: 'GOVERNMENT OF UTTAR PRADESH', img: upGov },
    { id: 2, name: 'URBAN DEVELOPMENT DEPARTMENT', img: urbanDev },
    { id: 3, name: 'india.gov.in national portal of india', img: indiaGov },
    { id: 4, name: 'GOVERNMENT OF UTTAR PRADESH', img: upGov },
    { id: 5, name: 'URBAN DEVELOPMENT DEPARTMENT', img: urbanDev },
    { id: 6, name: 'india.gov.in national portal of india', img: indiaGov }
  ]

  return (
    <div className="footer-container">
      {/* Top Section - Lighter Blue */}
      <div className="footer-top-section">
        <h2 className="important-websites-title">महत्वपूर्ण वेबसाइट</h2>
        
        <div className="logos-carousel-container">
          <div 
            className="logos-carousel" 
            style={{ transform: `translateX(-${currentSlide * 33.333}%)` }}
          >
            {logos.map((logo, index) => (
              <div key={index} className="logo-box">
                <div className="logo-content">{logo.name}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="carousel-dots">
          <button 
            className={`dot ${currentSlide === 0 ? 'active' : ''}`}
            onClick={() => setCurrentSlide(0)}
          ></button>
          <button 
            className={`dot ${currentSlide === 1 ? 'active' : ''}`}
            onClick={() => setCurrentSlide(1)}
          ></button>
        </div>
      </div>

      {/* Middle Section - Diagonal Divider and Logo */}
      <div className="footer-middle-section">
        <div className="diagonal-divider"></div>
        <div className="central-logo-container">
          <svg className="central-logo" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="footerLogoGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#87CEEB" stopOpacity="1"/>
                <stop offset="100%" stopColor="#1D357F" stopOpacity="1"/>
              </radialGradient>
              <path id="footerTopArc" d="M 30 100 A 70 70 0 0 1 170 100"/>
              <path id="footerBottomArc" d="M 170 100 A 70 70 0 0 1 30 100"/>
            </defs>
            
            {/* Yellow Ring */}
            <circle cx="100" cy="100" r="95" fill="none" stroke="#FFD700" strokeWidth="8"/>
            
            {/* Inner Circle */}
            <circle cx="100" cy="100" r="85" fill="url(#footerLogoGradient)" stroke="#1D357F" strokeWidth="2"/>
            
            {/* Top Arc Text */}
            <text fill="white" fontSize="11" fontFamily="Arial, sans-serif" fontWeight="bold">
              <textPath href="#footerTopArc" startOffset="50%" textAnchor="middle">
                उत्तर प्रदेश जल निगम (ग्रामीण)
              </textPath>
            </text>
            
            {/* Bottom Arc Text */}
            <text fill="white" fontSize="12" fontFamily="Arial, sans-serif" fontWeight="bold">
              <textPath href="#footerBottomArc" startOffset="50%" textAnchor="middle">
                जलम् जीवनम्
              </textPath>
            </text>
            
            {/* Center Water Droplet */}
            <path d="M 100 75 Q 90 95 100 115 Q 110 95 100 75" fill="#1D357F"/>
            
            {/* Left Fish */}
            <g transform="translate(55, 90) rotate(-20)">
              <ellipse cx="0" cy="0" rx="12" ry="5" fill="#FFD700"/>
              <path d="M -8 -2 Q -12 -4 -14 -2 Q -12 0 -8 2" fill="#FFD700"/>
              <circle cx="-4" cy="-1" r="1" fill="#1D357F"/>
            </g>
            
            {/* Right Fish */}
            <g transform="translate(145, 90) rotate(20)">
              <ellipse cx="0" cy="0" rx="12" ry="5" fill="#FFD700"/>
              <path d="M 8 -2 Q 12 -4 14 -2 Q 12 0 8 2" fill="#FFD700"/>
              <circle cx="4" cy="-1" r="1" fill="#1D357F"/>
            </g>
          </svg>
        </div>
      </div>

      {/* Bottom Section - Darker Blue */}
      <div className="footer-bottom-section">
        {/* Navigation Links */}
        <div className="footer-nav-links">
          <a href="#" className="footer-link">Sitemap</a>
          <a href="#" className="footer-link">Notices & Announcements</a>
          <a href="#" className="footer-link">Terms & Conditions</a>
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Hyperlink Policy</a>
          <a href="#" className="footer-link">Disclaimer</a>
          <a href="#" className="footer-link">Copyright Policy</a>
          <a href="#" className="footer-link">Help</a>
          <a href="#" className="footer-link">Feedback</a>
        </div>

        {/* Visitor Counter */}
        <div className="visitor-counter">
          <div className="counter-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="black"/>
            </svg>
          </div>
          <span className="counter-text">Number of visitors:</span>
          <div className="counter-display">{visitorCount}</div>
        </div>

        {/* Disclaimer Text */}
        <div className="footer-disclaimer">
          <p>This is the official website of Uttar Pradesh Jal Nigam (Rural), India.</p>
          <p>The content published on this website and its management is done by Uttar Pradesh Jal Nigam (Rural).</p>
          <p>
            For any questions regarding this website, please contact the{' '}
            <a href="#" className="web-manager-link">Web Information Manager</a>.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Footer
