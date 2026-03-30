// import React from "react";
// import "../Styles/Footer.css";
 

// const Footer = () => {
//   return (
//     <footer className="footer-container">
//       <div className="footer-content">

//         <div className="footer-about">
//           <h3>HealthCare</h3>
//           <p>
//             Our goal is to deliver quality care in a courteous, respectful,
//             and compassionate manner.
//           </p>
//           <a href="#" className="appointment-link">Make Appointment →</a>
//         </div>

//         <div className="footer-section">
//           <h4>Departments</h4>
//           <ul>
//             <li>Radiology</li>
//             <li>Microbiology</li>
//             <li>Biochemistry</li>
//             <li>Pathology</li>
//             <li>Pediatrics</li>
//           </ul>
//         </div>

//         <div className="footer-section">
//           <h4>Useful Links</h4>
//           <ul>
//             <li>All Doctors</li>
//             <li>Services</li>
//             <li>Contact</li>
//             <li>Book Appointment</li>
//           </ul>
//         </div>

//         <div className="footer-contact">
//           <h4>Quick Contact</h4>
//           <p>📞 1800123599999</p>
//           <p>No 4A Dr J J Nagar, Mogappair, Chennai-37.</p>
//           <a href="#" className="directions-link">→ Get Directions</a>
//         </div>

//       </div>

//       <div className="footer-bottom">
//         © {new Date().getFullYear()} HealthCare • All rights reserved.
//       </div>
//     <div className="footer-map">
//   <iframe
//     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.199574822826!2d80.18941177480684!3d13.082680013893219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5263c61176aa77%3A0xef41cd1bb157ccd2!2sMogappair%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1704629999999"
//     width="100%"
//     height="200"
//     style={{ border: "0", borderRadius: "8px" }}
//     allowFullScreen=""
//     loading="lazy"
//     referrerPolicy="no-referrer-when-downgrade"
//   ></iframe>
// </div>

//     </footer>
//   );
// };

// export default Footer;

import React from "react";
import "../Styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">

        <div className="footer-about">
          <h3>HealthCare</h3>
          <p>
            Our goal is to deliver quality care in a courteous, respectful,
            and compassionate manner.
          </p>

          {/* Valid Navigation Link */}
          <a href="/appointment" className="appointment-link">
            Make Appointment →
          </a>
        </div>

        <div className="footer-section">
          <h4>Departments</h4>
          <ul>
            <li>Radiology</li>
            <li>Microbiology</li>
            <li>Biochemistry</li>
            <li>Pathology</li>
            <li>Pediatrics</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Useful Links</h4>
          <ul>
            <li><a href="/doctors">All Doctors</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/appointment">Book Appointment</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Quick Contact</h4>
          <p>📞 1800123599999</p>
          <p>No 4A Dr J J Nagar, Mogappair, Chennai-37.</p>

          {/* Valid Google Maps Direction Link */}
          <a
            href="https://www.google.com/maps/place/Mogappair,+Chennai"
            className="directions-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            → Get Directions
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} HealthCare • All rights reserved.
      </div>

      {/* Map Section */}
      <div className="footer-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3915.199574822826!2d80.18941177480684!3d13.082680013893219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5263c61176aa77%3A0xef41cd1bb157ccd2!2sMogappair%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1704629999999"
          title="Mogappair Chennai Location Map"
          width="100%"
          height="200"
          style={{ border: "0", borderRadius: "8px" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

    </footer>
  );
};

export default Footer;
