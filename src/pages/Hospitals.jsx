import React from "react";

function Hospitals() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Hospital Profiles</h1>

      <div style={styles.card}>
        <h2>City Care Hospital</h2>
        <p>Location: Hyderabad</p>
        <p>Specialization: Cardiology</p>
      </div>

      <div style={styles.card}>
        <h2>Sunrise Hospital</h2>
        <p>Location: Bangalore</p>
        <p>Specialization: Neurology</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    marginTop: "15px",
    borderRadius: "8px",
  },
};

export default Hospitals;