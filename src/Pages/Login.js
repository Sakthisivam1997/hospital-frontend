
  import React, { useState } from "react";
  import { useNavigate } from "react-router-dom";
  import "../Styles/Login.css";

  function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
      e.preventDefault();
      setMessage("");
      

      try {
        const res = await fetch(
          `https://68835b7f21fa24876a9dc6a5.mockapi.io/demo?email=${email.trim()}`
          
        );

        if (!res.ok) throw new Error("Network failed");

        const data = await res.json();

        if (data.length > 0 && data[0].password === password) {
          setMessage("✅ Login successful!");

          // Save full user details
          localStorage.setItem("userData", JSON.stringify(data[0]));

          // If remember me checked → save email
          if (rememberMe) localStorage.setItem("userEmail", email);

          // Redirect to profile page
          setTimeout(() => navigate("/profile"), 800);

        } else {
          setMessage("❌ Invalid email or password.");
        }
      } catch (error) {
        console.error(error);
        setMessage("⚠️ Error logging in. Please try again.");
      }
    };

    return (
      <div className="login-container">
        <div className="login-box">
          <h2><span className="highlight">USER</span> LOGIN</h2>
          <div className="user-icon">👤</div>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              /> Remember Me
            </label>

            <button type="submit" className="send-button">Send</button>
          </form>

          {message && <p className="message">{message}</p>}
        </div>
      </div>
    );
  }

export default Login;
