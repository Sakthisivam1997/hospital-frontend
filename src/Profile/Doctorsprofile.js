import React from "react";
import { useParams } from "react-router-dom";
 
import '../Styles/Doctorsprofile.css'
import DoctorsData from "../Pages/Doctorsdata";

function DoctorsProfile() {
  const { id } = useParams();
  const doctor = DoctorsData.find((doc) => doc.id === parseInt(id));

  if (!doctor) return <h2>Doctor not found</h2>;

  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-left">
          <img src={doctor.img} alt={doctor.name} className="profile-img" />
          <div className="profile-banner">
            <h2>{doctor.name}</h2>
            <p>{doctor.role}</p>
          </div>
        </div>

        <div className="profile-right">
          <div className="profile-section">
            <h3>PROFILE</h3>
            <p><strong>{doctor.name}</strong><br />{doctor.role}</p>
            <p>{doctor.degree}</p>
            <p>{doctor.hospital}</p>
          </div>

          <div className="profile-info-row">
            <div><strong>Experience:</strong> {doctor.experience}</div>
            <div><strong>Languages:</strong> {doctor.languages}</div>
            <div><strong>Contact:</strong> {doctor.contact}</div>
          </div>

          <div className="profile-section">
            <h3>CONTACT</h3>
            <p>📞 {doctor.contact}</p>
            <p>📍 {doctor.address}</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default DoctorsProfile;
