import React from 'react'
import './IntroductionPage.css'

function IntroductionPage() {
  return (
    <div className="introduction-page">
      {/* Decorative white brush stroke at the top */}
      <div className="top-brush-stroke">
        <svg width="100%" height="80" viewBox="0 0 1200 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,5 C50,2 100,8 150,5 C200,2 250,10 300,8 C350,6 400,12 450,10 C500,8 550,15 600,12 C650,9 700,18 750,15 C800,12 850,20 900,18 C950,16 1000,22 1050,20 C1100,18 1150,25 1200,22 L1200,80 L0,80 Z" fill="white"/>
          <path d="M0,10 C30,8 60,12 90,10 C120,8 150,14 180,12 C210,10 240,16 270,14 C300,12 330,18 360,16 C390,14 420,20 450,18 C480,16 510,22 540,20 C570,18 600,24 630,22 C660,20 690,26 720,24 C750,22 780,28 810,26 C840,24 870,30 900,28 C930,26 960,32 990,30 C1020,28 1050,34 1080,32 C1110,30 1140,36 1170,34 L1200,32 L1200,80 L0,80 Z" fill="white" opacity="0.95"/>
        </svg>
      </div>

      {/* Main content container */}
      <div className="content-container">
        {/* Left side - Image with orange border and embedded logo */}
        <div className="image-section">
          <div className="image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500&h=600&fit=crop" 
              alt="Child drinking water" 
              className="main-image"
            />
            {/* Embedded circular logo in bottom-right corner */}
            <div className="embedded-logo">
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
              </svg>
            </div>
          </div>
        </div>

        {/* Right side - Text content */}
        <div className="text-section">
          <h1 className="main-heading">Uttar Pradesh Jal Nigam (Rural)</h1>
          <div className="content-text">
            <p>
              In 1986, the National Drinking Water Mission (NDWM), popularly known as the Technology Mission was launched in order to provide scientific input and cost effective technological solutions to address water scarcity.
            </p>
            <p>
              In the Eighth Plan (1992-97), Sub-missions for tackling quality problem i.e., habitations suffering from excess Arsenic, Fluoride, Iron, salinity, scarcity of water sources, and requiring sustainability of the sources & the systems, were taken up.
            </p>
            <p>
              In 1999-2000, decentralized, demand-driven, community-managed sector reforms were undertaken involving Gram Panchayats/ local community in planning, implementation and management of drinking water schemes. This was later scaled up as Swajaldhara in 2002 and was implemented till 2007-08.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IntroductionPage
