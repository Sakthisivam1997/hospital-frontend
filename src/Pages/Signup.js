// import React, { useState, useEffect } from "react";

// function SignupWithList() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [users, setUsers] = useState([]);

//   const API_URL = "https://68835b7f21fa24876a9dc6a5.mockapi.io/signup";

//   // Fetch all users
//   const fetchUsers = async () => {
//     try {
//       const res = await fetch(API_URL);
//       const data = await res.json();
//       setUsers(data);
//     } catch (err) {
//       console.error("Error fetching users:", err);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     const user = { name, email, password };

//     try {
//       const res = await fetch(API_URL, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(user),
//       });

//       if (res.ok) {
//         setName("");
//         setEmail("");
//         setPassword("");
//         fetchUsers(); // Refresh user list
//       } else {
//         alert("Signup failed");
//       }
//     } catch (err) {
//       console.error("Error signing up:", err);
//       alert("Error signing up");
//     }
//   };

//   return (
//     <div style={{ maxWidth: "400px", margin: "auto" }}>
//       <h2>Signup</h2>
//       <form onSubmit={handleSignup}>
//         <input
//           type="text"
//           placeholder="Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit">Signup</button>
//       </form>

//       <h3>Registered Users</h3>
//       <ul>
//         {users.map((u) => (
//           <li key={u.id}>
//             {u.name} - {u.email}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default SignupWithList;




import React, { useState, useEffect } from "react";

function SignupWithList() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);

  const API_URL = "https://68835ee721fa24876a9dd2c2.mockapi.io/user";

  const fetchUsers = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();

    // ✅ Duplicate check
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      alert("User already exists ❌");
      return;
    }

    const user = { name, email, password };

    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });

    if (res.ok) {
      alert("Signup Successful ✅");

      setName("");
      setEmail("");
      setPassword("");

      fetchUsers();
    }
  };

  return (
    <div style={styles.container}>
      <h2>Signup</h2>

      <form onSubmit={handleSignup} style={styles.form}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Signup
        </button>
      </form>

      <h3>Registered Users</h3>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name} - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "auto",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    backgroundColor: "blue",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default SignupWithList;