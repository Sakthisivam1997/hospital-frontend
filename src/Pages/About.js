import React from "react";
import "../Styles/About.css";

function About() {
  return (
    <div className="about-container">

      <div className="about-banner">
        <h1>About Our Hospital</h1>
        <p>Your Health, Our Priority</p>
      </div>

      <div className="about-content">
        <h2>Welcome to Our Hospital</h2>
        <p>
          Our Hospital is a multi-specialty healthcare center dedicated to providing 
          high-quality medical services with compassion and care. With state-of-the-art 
          infrastructure, modern technology, and highly qualified medical experts, 
          we ensure patients receive the best possible treatment.
        </p>

        <p>
          Our mission is to make healthcare accessible and affordable while maintaining 
          excellence in service and patient satisfaction. We focus on continuous improvement 
          and ensure every patient is treated with dignity and respect.
        </p>
      </div>

      <div className="about-sections">
        <div className="about-card">
          <h3>Our Mission</h3>
          <p>
            To deliver quality healthcare services with compassion, ensuring 
            patient-centric treatment and improved well-being.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Vision</h3>
          <p>
            To be a leading healthcare institution recognized for excellence, reliability, 
            and medical innovation.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Values</h3>
          <p>
            Compassion • Integrity • Excellence • Dedication • Patient Safety
          </p>
        </div>
      </div>

      <div className="about-stats">
        <div className="stat-box">
          <h2>150+</h2>
          <p>Qualified Doctors</p>
        </div>
        <div className="stat-box">
          <h2>20+</h2>
          <p>Medical Departments</p>
        </div>
        <div className="stat-box">
          <h2>50,000+</h2>
          <p>Patients Treated</p>
        </div>
      </div>

    </div>
  );
}

export default About;
