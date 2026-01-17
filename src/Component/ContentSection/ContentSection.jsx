import React from 'react'
import './ContentSection.css'

function ContentSection() {
  return (
    <div className="content-section-container">
      <div className="content-section-wrapper">
        {/* Left Section - Main Content */}
        <div className="content-left">
          <div className="content-heading">
            <h1>Uttar Pradesh Jal Nigam (Rural)</h1>
            <div className="heading-underline"></div>
          </div>

          <div className="content-paragraphs">
            <p>
              The Jal Jeevan Mission (JJM) was announced by the Hon'ble Prime Minister on 
              15th August, 2019 with the objective to provide <strong>Functional Household Tap 
              Connection (FHTC) by 2024</strong> to every rural household in the country. The mission 
              envisions providing assured supply of potable water to every rural household through 
              Functional Household Tap Connection (FHTC) at a service level of 55 litres per 
              capita per day.
            </p>

            <p>
              The Jal Jeevan Mission is based on a community approach to water and includes extensive 
              information, education and communication as a key component of the mission. JJM looks to 
              create a Jan Andolan for water, thereby making it everyone's priority.
            </p>

            <p>
              The Jal Jeevan Mission is being implemented in partnership with states to enable rural 
              communities in testing the quality of water and monitoring the implementation of the 
              programme. A multi-stakeholder approach at <strong>National, State, District and Village level</strong> 
              is being adopted for timely results.
            </p>
          </div>

          <button className="read-more-btn">READ MORE</button>
        </div>

        {/* Right Section - Profile Cards */}
        <div className="content-right">
          <div className="profile-card">
            <div className="profile-image-container">
              <img 
                src="https://via.placeholder.com/120x120/F28500/FFFFFF?text=AS" 
                alt="Shri Anurag Srivastava, IAS"
                className="profile-image"
              />
            </div>
            <div className="profile-name">Shri Anurag Srivastava, IAS</div>
            <div className="profile-designation">Chairman Jal Nigam (Rural), Uttar Pradesh</div>
          </div>

          <div className="profile-card">
            <div className="profile-image-container">
              <img 
                src="https://via.placeholder.com/120x120/F28500/FFFFFF?text=RS" 
                alt="Dr. Raj Shekhar, IAS"
                className="profile-image"
              />
            </div>
            <div className="profile-name">Dr. Raj Shekhar, IAS</div>
            <div className="profile-designation">Managing Director Jal Nigam (Rural), Uttar Pradesh</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContentSection