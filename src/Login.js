import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      alert(res.data.message);

      localStorage.setItem("token", res.data.token);

      // Redirect to Dashboard
      navigate("/dashboard");

    } catch (err) {
      alert("Login Failed");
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
      padding: "35px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(10px)",
      textAlign: "center",
      boxShadow: "0 0 20px #00f7ff",
    },
    title: {
      color: "#00f7ff",
      fontSize: "32px",
      marginBottom: "10px",
    },
    subtitle: {
      color: "white",
      marginBottom: "25px",
    },
    input: {
      width: "100%",
      padding: "14px",
      marginBottom: "15px",
      borderRadius: "10px",
      border: "none",
      outline: "none",
      background: "#1e293b",
      color: "white",
      fontSize: "16px",
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: "14px",
      background: "#00f7ff",
      color: "#000",
      border: "none",
      borderRadius: "10px",
      fontSize: "18px",
      fontWeight: "bold",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <h1 style={styles.title}>🎮 ShopSphere</h1>
        <p style={styles.subtitle}>Player Login</p>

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

        <button style={styles.button} onClick={login}>
          LOGIN
        </button>
      </div>
    </div>
  );
}

export default Login;