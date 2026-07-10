import React, { useState } from "react";

function Login({ onLogin }: { onLogin: () => void }) {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = () => {
  if (email === "admin@gmail.com" && password === "admin123") {
    onLogin();
  } else {
    alert("Invalid Email or Password");
  }
}; 
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#e6f7ff",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "350px",
          boxShadow: "0 0 10px gray",
        }}
      >
        <h2 style={{ textAlign: "center" }}>AquaFlow Login</h2>

        <input
  type="email"
  placeholder="Enter Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  style={{ width: "100%", padding: "10px", marginTop: "15px" }}
/>

        <input
  type="password"
  placeholder="Enter Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  style={{ width: "100%", padding: "10px", marginTop: "15px" }}
/>
        <button
        onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "20px",
            background: "#0099cc",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;