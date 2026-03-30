import React from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Doctors.css";

import Doctors1 from "../Images/Doctors1.jpeg"; 
import Doctors2 from "../Images/Doctors2.jpeg";
import female from "../Images/female.jpeg";
import Female2 from "../Images/Female 2.jpeg";
import Female3 from "../Images/Female 3.jpeg";
import Female4 from "../Images/female 4.jpeg";
import Male1 from "../Images/Male1.jpeg";

function DoctorsList() {
  const navigate = useNavigate();

  const doctors = [
    { id: 1, name: "Dr. Nabila", role: "Internist", img: Doctors1 },
    { id: 2, name: "Dr. Ibrahim", role: "Surgeon", img: Doctors2 },
    { id: 3, name: "Dr. Abi", role: "ENT Care", img: female },
    { id: 4, name: "Dr. Priya", role: "Neurology", img: Female2 },
    { id: 5, name: "Dr. Nabila", role: "Dental", img: Female3 },
    { id: 6, name: "Dr. Kumar", role: "Ophthalmology", img: Female4 },
    { id: 7, name: "Dr. Jeba Kumar", role: "Clinical Psychologist", img: Male1 },
    { id: 8, name: "Dr. Phillips", role: "Lung Specialist", img: Doctors2 },
  ];

  const goToProfile = (id) => {
    navigate(`/doctor/${id}`);
  };

  return (
    <div className="doctors-container">
      {doctors.map((doc) => (
        <div
          key={doc.id}
          className="doctor-card"
          onClick={() => goToProfile(doc.id)}
        >
          <img src={doc.img} alt={doc.name} />
          <h3>{doc.name}</h3>
          <p>{doc.role}</p>
        </div>
      ))}
    </div>
  );
}

export default DoctorsList;