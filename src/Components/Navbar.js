// import React from "react";
// import { Link } from "react-router-dom";
// import "../Styles/navbar.css";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <div className="navbar-logo">
//         <h2>Doctor <span>Guide</span></h2>
//       </div>

//       <ul className="nav-links">
//         <li><Link to="/">Home</Link></li>
//         <li><Link to="/services">Service</Link></li>
//         <li><Link to="/about">About</Link></li>
//         <li><Link to="/doctors">Doctors</Link></li>

//         <li><Link to="/contact">Contact</Link></li>
      
    
//       </ul>

//       <div className="nav-buttons">
//         <Link to="/login" className="btn login-btn">Login</Link>
//         <Link to="/signup" className="btn signup-btn">Signup</Link>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;




// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "../Styles/navbar.css";

// function Navbar() {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("userData");
//     if (storedUser) setUser(JSON.parse(storedUser));
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("userData");
//     setUser(null);
//     navigate("/login");
//   };

//   return (
//     <nav className="navbar">
//       <div className="navbar-logo">
//         <h2>Doctor <span>Guide</span></h2>
//       </div>

//       <ul className="nav-links">
//         <li><Link to="/">Home</Link></li>
//         <li><Link to="/services">Service</Link></li>
//         <li><Link to="/about">About</Link></li>
//         <li><Link to="/doctors">Doctors</Link></li>
//         <li><Link to="/contact">Contact</Link></li>
//       </ul>

//       <div className="nav-buttons">
//         {user ? (
//           <>
//             <Link to="/profile" className="username">
//               👤 {user.name}
//             </Link>
//             <button onClick={handleLogout} className="btn logout-btn">
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" className="btn login-btn">Login</Link>
//             <Link to="/signup" className="btn signup-btn">Signup</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/navbar.css";

function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false); // <-- hamburger state
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("userData");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userData");
    setUser(null);
    navigate("/login");
    setMenuOpen(false); // close menu on logout
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>Doctor <span>Guide</span></h2>
      </div>

      {/* Hamburger Icon */}
      <div className={`hamburger ${menuOpen ? "active" : ""}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/services" onClick={() => setMenuOpen(false)}>Service</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link to="/doctors" onClick={() => setMenuOpen(false)}>Doctors</Link></li>
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        {user ? (
          <>
            <li><Link to="/profile" className="username" onClick={() => setMenuOpen(false)}>👤 {user.name}</Link></li>
            <li><button onClick={handleLogout} className="btn logout-btn">Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login" className="btn login-btn" onClick={() => setMenuOpen(false)}>Login</Link></li>
            <li><Link to="/signup" className="btn signup-btn" onClick={() => setMenuOpen(false)}>Signup</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
