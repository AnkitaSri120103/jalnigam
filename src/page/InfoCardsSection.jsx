import React from 'react'
import './InfoCardsSection.css'

function InfoCardsSection() {
  return (
    <div className="info-cards-section">
      {/* Card 1: GOs & Circulars */}
      <div className="info-card">
        <div className="card-header">
          <h2>GOs & Circulars</h2>
        </div>
        <div className="card-content">
          <div className="card-item">
            <div className="item-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 9v-1c0-4.97-4.03-9-9-9S3 5.03 3 10v1c0 1.66-1.34 3-3 3v1h24v-1c-1.66 0-3-1.34-3-3zm-2 0c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1c0-3.86 3.14-7 7-7s7 3.14 7 7v1z" fill="#1a3674"/>
              </svg>
            </div>
            <div className="item-content">
              <h3 className="item-title">Government Orders</h3>
              <p className="item-details">Size: 243 KB | Language: English</p>
              <p className="item-date">Updated on : <strong>29/04/2024</strong></p>
            </div>
          </div>
          <div className="item-divider"></div>
          <div className="card-item">
            <div className="item-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 9v-1c0-4.97-4.03-9-9-9S3 5.03 3 10v1c0 1.66-1.34 3-3 3v1h24v-1c-1.66 0-3-1.34-3-3zm-2 0c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1c0-3.86 3.14-7 7-7s7 3.14 7 7v1z" fill="#1a3674"/>
              </svg>
            </div>
            <div className="item-content">
              <h3 className="item-title">Circulars</h3>
              <p className="item-details">Size: 243 KB | Language: English</p>
              <p className="item-date">Updated on : <strong>29/04/2024</strong></p>
            </div>
          </div>
          <div className="view-more-link">
            <a href="#">View More <span className="arrow">►</span></a>
          </div>
        </div>
      </div>

      {/* Card 2: E-Book */}
      <div className="info-card">
        <div className="card-header">
          <h2>E-Book</h2>
        </div>
        <div className="card-content">
          <div className="card-item">
            <div className="item-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 9v-1c0-4.97-4.03-9-9-9S3 5.03 3 10v1c0 1.66-1.34 3-3 3v1h24v-1c-1.66 0-3-1.34-3-3zm-2 0c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1c0-3.86 3.14-7 7-7s7 3.14 7 7v1z" fill="#1a3674"/>
              </svg>
            </div>
            <div className="item-content">
              <h3 className="item-title">Coffee Table Book</h3>
              <p className="item-details">Size: 243 KB | Language: English</p>
              <p className="item-date">Updated on : <strong>20/04/2024</strong></p>
            </div>
          </div>
          <div className="item-divider"></div>
          <div className="card-item">
            <div className="item-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 9v-1c0-4.97-4.03-9-9-9S3 5.03 3 10v1c0 1.66-1.34 3-3 3v1h24v-1c-1.66 0-3-1.34-3-3zm-2 0c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1c0-3.86 3.14-7 7-7s7 3.14 7 7v1z" fill="#1a3674"/>
              </svg>
            </div>
            <div className="item-content">
              <h3 className="item-title">E- Book</h3>
              <p className="item-details">Size: 243 KB | Language: English</p>
              <p className="item-date">Updated on : <strong>22/04/2024</strong></p>
            </div>
          </div>
          <div className="item-divider"></div>
          <div className="card-item">
            <div className="item-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 9v-1c0-4.97-4.03-9-9-9S3 5.03 3 10v1c0 1.66-1.34 3-3 3v1h24v-1c-1.66 0-3-1.34-3-3zm-2 0c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1c0-3.86 3.14-7 7-7s7 3.14 7 7v1z" fill="#1a3674"/>
              </svg>
            </div>
            <div className="item-content">
              <h3 className="item-title">JJM Booklet</h3>
              <p className="item-details">Size: 243 KB | Language: English</p>
              <p className="item-date">Updated on : <strong>29/04/2024</strong></p>
            </div>
          </div>
          <div className="view-more-link">
            <a href="#">View More <span className="arrow">►</span></a>
          </div>
        </div>
      </div>

      {/* Card 3: News & Events */}
      <div className="info-card">
        <div className="card-header">
          <h2>News & Events</h2>
        </div>
        <div className="card-content">
          <div className="card-item">
            <div className="item-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 9v-1c0-4.97-4.03-9-9-9S3 5.03 3 10v1c0 1.66-1.34 3-3 3v1h24v-1c-1.66 0-3-1.34-3-3zm-2 0c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1v-1c0-3.86 3.14-7 7-7s7 3.14 7 7v1z" fill="#1a3674"/>
              </svg>
            </div>
            <div className="item-content">
              <h3 className="item-title">Prime Minister's Award for Excellence in Public Administration</h3>
              <p className="item-details">Language: English</p>
              <p className="item-date">Updated on : <strong>23/04/2025</strong></p>
            </div>
          </div>
          <div className="view-more-link">
            <a href="#">View More <span className="arrow">►</span></a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InfoCardsSection
