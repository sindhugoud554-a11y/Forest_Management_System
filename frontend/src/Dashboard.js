import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Dashboard() {
  const [data, setData] = useState({
    forests: 0,
    animals: 0,
    incidents: 0
  });

  useEffect(() => {
    axios.get('http://localhost:8081/api/dashboard/stats')
      .then(res => setData(res.data))
      .catch(err => console.error("Error fetching stats:", err));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>🌲 Forest Management Dashboard</h1>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/forests" style={{ marginRight: "15px" }}>Manage Forests</Link>
        <Link to="/animals" style={{ marginRight: "15px" }}>Manage Animals</Link>
        <Link to="/incidents">Manage Incidents</Link>
      </nav>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={cardStyle}>
          <h3>Total Forests</h3>
          <p style={{fontSize: "24px", fontWeight: "bold"}}>{data.forests}</p>
        </div>
        <div style={cardStyle}>
          <h3>Total Animals</h3>
          <p style={{fontSize: "24px", fontWeight: "bold"}}>{data.animals}</p>
        </div>
        <div style={cardStyle}>
          <h3>Incidents</h3>
          <p style={{fontSize: "24px", fontWeight: "bold"}}>{data.incidents}</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  padding: "20px",
  background: "#e6f2ff",
  borderRadius: "10px",
  width: "200px",
  textAlign: "center",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)"
};

export default Dashboard;