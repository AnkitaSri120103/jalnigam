import React from 'react'
import './WhatsNew.css'

function WhatsNew() {
  return (
    <div className="whats-new-section">
      <div className="section-title-container">
        <h2 className="section-title">What's New</h2>
        <div className="title-underline"></div>
      </div>
      
      <div className="whats-new-cards">
        {/* Card 1: Photo Gallery */}
        <div className="whats-new-card">
          <div className="card-image-area">
            <img 
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop" 
              alt="Photo Gallery" 
              className="card-image"
            />
          </div>
          <div className="card-button">
            Photo Gallery
          </div>
        </div>

        {/* Card 2: Video Gallery */}
        <div className="whats-new-card">
          <div className="card-image-area video-card">
            <div className="video-preview">
              <div className="video-frame">
                <div className="video-logo-container">
                  <svg className="video-logo" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <radialGradient id="videoLogoGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#87CEEB" stopOpacity="1"/>
                        <stop offset="100%" stopColor="#1D357F" stopOpacity="1"/>
                      </radialGradient>
                      <path id="videoTopArc" d="M 30 100 A 70 70 0 0 1 170 100"/>
                      <path id="videoBottomArc" d="M 170 100 A 70 70 0 0 1 30 100"/>
                    </defs>
                    <circle cx="100" cy="100" r="95" fill="url(#videoLogoGradient)" stroke="#1D357F" strokeWidth="2"/>
                    <text fill="white" fontSize="11" fontFamily="Arial, sans-serif" fontWeight="bold">
                      <textPath href="#videoTopArc" startOffset="50%" textAnchor="middle">
                        उत्तर प्रदेश जल निगम (ग्रामीण)
                      </textPath>
                    </text>
                    <text fill="white" fontSize="12" fontFamily="Arial, sans-serif" fontWeight="bold">
                      <textPath href="#videoBottomArc" startOffset="50%" textAnchor="middle">
                        जलम् जीवनम्
                      </textPath>
                    </text>
                    <path d="M 100 75 Q 90 95 100 115 Q 110 95 100 75" fill="#1D357F"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="card-button">
            Video Gallery
          </div>
        </div>

        {/* Card 3: News And Events */}
        <div className="whats-new-card">
          <div className="card-image-area news-card">
            <div className="chalkboard">
              <div className="chalkboard-text">NEWS & EVENTS</div>
              <div className="chalk-hand">
                <svg width="80" height="60" viewBox="0 0 80 60" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 40 30 Q 30 25 20 30 Q 10 35 15 40 Q 20 45 25 42 Q 30 38 35 40 Q 40 42 45 40 Q 50 38 55 40 Q 60 42 65 40" 
                        stroke="#FFD700" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  <path d="M 65 40 L 60 45 L 55 40" stroke="#FFD700" strokeWidth="2" fill="none"/>
                </svg>
              </div>
            </div>
          </div>
          <div className="card-button">
            News And Events
          </div>
        </div>

        {/* Card 4: Downloads */}
        <div className="whats-new-card">
          <div className="card-image-area downloads-card">
            <div className="laptop-container">
              <svg width="200" height="150" viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
                {/* Laptop Base */}
                <rect x="30" y="80" width="140" height="20" rx="2" fill="#C0C0C0"/>
                <rect x="20" y="100" width="160" height="8" rx="4" fill="#A0A0A0"/>
                {/* Laptop Screen */}
                <rect x="40" y="30" width="120" height="75" rx="3" fill="#E8E8E8" stroke="#C0C0C0" strokeWidth="2"/>
                <rect x="45" y="35" width="110" height="65" fill="#F5F5F5"/>
                {/* PDF Icon on Screen */}
                <rect x="75" y="45" width="50" height="60" rx="2" fill="white" stroke="#E0E0E0" strokeWidth="1"/>
                <rect x="80" y="50" width="40" height="8" fill="#E0E0E0"/>
                <rect x="80" y="62" width="40" height="3" fill="#F0F0F0"/>
                <rect x="80" y="68" width="30" height="3" fill="#F0F0F0"/>
                <rect x="80" y="74" width="35" height="3" fill="#F0F0F0"/>
                <rect x="75" y="45" width="50" height="12" fill="#DC143C" rx="2"/>
                <text x="100" y="53" textAnchor="middle" fill="white" fontSize="8" fontFamily="Arial" fontWeight="bold">PDF</text>
                {/* Download waves */}
                <circle cx="180" cy="50" r="15" fill="none" stroke="#4CAF50" strokeWidth="2" strokeDasharray="5,5" opacity="0.6"/>
                <circle cx="180" cy="50" r="25" fill="none" stroke="#4CAF50" strokeWidth="2" strokeDasharray="5,5" opacity="0.4"/>
                <circle cx="180" cy="50" r="35" fill="none" stroke="#4CAF50" strokeWidth="2" strokeDasharray="5,5" opacity="0.2"/>
              </svg>
            </div>
          </div>
          <div className="card-button">
            Downloads
          </div>
        </div>
      </div>
    </div>
  )
}

export default WhatsNew
