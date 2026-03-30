import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout/Layout";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Services from "./Pages/Services";
import Signup from "./Pages/Signup";
import DoctorsList from "./Pages/Doctors";
import Doctorsprofile from "./Profile/Doctorsprofile"; // ✅ corrected path

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<Services />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/doctors" element={<DoctorsList />} />
        <Route path="/doctor/:id" element={<Doctorsprofile />} />
      </Routes>
    </Layout>
  );
}

export default App;
