import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await axios.post("http://localhost:5000/api/register", {
        name,
        email,
        password,
      });

      alert("Registration Successful");
    } catch (err) {
      alert("Registration Failed");
    }
  };

  const styles = {
    page: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg,#0f172a,#020617,#111827)",
    },
    box: {
      width: "350px",
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(10px)",
      padding: "35px",
      borderRadius: "20px",
      textAlign: "center",
      boxShadow: "0 0 20px #00f7ff",
    },
    title: {
      color: "#00f7ff",
      marginBottom: "25px",
      fontSize: "30px",
    },
    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "15px",
      border: "none",
      borderRadius: "10px",
      outline: "none",
      fontSize: "16px",
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: "12px",
      background: "#00f7ff",
      color: "#000",
      border: "none",
      borderRadius: "10px",
      fontSize: "17px",
      fontWeight: "bold",
      cursor: "pointer",
    },
    text: {
      color: "#fff",
      marginTop: "20px",
    },
    link: {
      color: "#00f7ff",
      textDecoration: "none",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <h2 style={styles.title}>🎮 ShopSphere Register</h2>

        <input
          type="text"
          placeholder="Enter Name"
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={register}>
          REGISTER
        </button>

        <p style={styles.text}>
          Already have an account?{" "}
          <Link to="/" style={styles.link}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;