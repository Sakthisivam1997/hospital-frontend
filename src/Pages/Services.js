 



import React from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Services.css";
import ServicesData from "../Servicesdata/Servicesdata";

const Services = () => {
  const navigate = useNavigate();

  // Function to navigate to service details page
  const goToDetails = (id) => {
    navigate(`/service/${id}`);
  };

  return (
    <div className="services-container">
      <h1>Our Medical Services</h1>
      <p className="services-intro">
        We provide world-class medical treatment with expert doctors and modern equipment.
      </p>

      <div className="services-grid">
        {ServicesData.map((service) => (
          <div className="service-card" key={service.id}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.name}</h3>
            <p>{service.short}</p>
            {/* Button to go to details */}
            <button
              className="service-btn"
              onClick={() => goToDetails(service.id)}
            >
              Learn More →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
