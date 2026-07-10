import React from "react";

function Dashboard() {
  return (
    <div
      style={{
        padding: "30px",
        background: "#f4f9fc",
        minHeight: "100vh",
      }}
    >
      <h1>Grey Water Management System</h1>
      <h3>Dashboard</h3>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            width: "220px",
            padding: "20px",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0 0 8px gray",
          }}
        >
          <h2>Water Collected</h2>
          <p>150 Litres</p>
        </div>

        <div
          style={{
            width: "220px",
            padding: "20px",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0 0 8px gray",
          }}
        >
          <h2>Water Reused</h2>
          <p>120 Litres</p>
        </div>

        <div
          style={{
            width: "220px",
            padding: "20px",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0 0 8px gray",
          }}
        >
          <h2>Tank Level</h2>
          <p>80%</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;