// import React from 'react';
// import '../Styles/home.css';
// import Doctors1 from "../Images/Doctors2.jpeg"; 

// const Home = () => {
//   return (
//     <>
//       {/* Home Section */}
//       <div className="home-container">
//         <div className="home-left">
//           <h1>Find The Care<br />You Need</h1>
//           <p>
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Perferendis reiciendis enim illum ea ipsa.
//           </p>
//           <button className="appointment-btn">Make Appointment</button>
//         </div>

//         <div className="home-right">
//           <img src={Doctors1} alt="Doctor 1" className="doctor-img" />
//         </div>
//       </div>

      // {/* Footer Section */}
      /* <footer className="footer-container">
        <div className="footer-content">
          
          <div className="footer-about">
            <h3>HealthCare</h3>
            <p>
              Our goal is to deliver quality care in a courteous, respectful, and compassionate
              manner. We hope you will allow us to care for you and strive to be the first and best
              choice for your family healthcare.
            </p>
            <a href="#" className="appointment-link">Make Appointment →</a>
          </div>

          <div className="footer-section">
            <h4>Departments</h4>
            <ul>
              <li>Radiology</li>
              <li>Respiratory Medicine</li>
              <li>Microbiology</li>
              <li>Biochemistry</li>
              <li>Histopathology</li>
              <li>Transfusion Medicine</li>
              <li>Nutrition & Dietetics</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Links</h4>
            <ul>
              <li>BMW Data</li>
              <li>Pastoral Care & Medical Social Work</li>
              <li>Nutrition and Dietetics</li>
              <li>Physical Medicine</li>
              <li>Community Medicine</li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Quick Contacts</h4>
            <p>If you have any questions or need help, feel free to contact our team.</p>
            <p className="phone">📞 1800123599999</p>
            <p>No 4A Dr J J Nagar, Mogappair, Chennai-37.</p>
            <a href="#" className="directions-link">→ Get Directions</a>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} HealthCare • All rights reserved.
        </div>
      </footer>
    </>
  );
}; */

// export default Home;



 import React from 'react';
 import '../Styles/home.css';
 import Doctors1 from "../Images/Doctors2.jpeg"; 

const Home = () => {
  return (
    <>
      {/* Home Section */}
      <div className="home-container">
        <div className="home-left">
          <h1>Find The Care<br />You Need</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Perferendis reiciendis enim illum ea ipsa.
          </p>
          <button className="appointment-btn">Make Appointment</button>
        </div>

        <div className="home-right">
          <img src={Doctors1} alt="Doctor" className="doctor-img" />
        </div>
      </div>
    </>
  );
};

export default Home;
