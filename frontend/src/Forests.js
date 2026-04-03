import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Forests() {
  const [forests, setForests] = useState([]);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [area, setArea] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8081/api/forests').then(res => setForests(res.data));
  }, []);

  const handleAdd = () => {
    axios.post('http://localhost:8081/api/forests', { name, location, area: parseFloat(area) })
      .then(res => setForests([...forests, res.data]));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>🌳 Manage Forests</h2>
      <Link to="/dashboard">Back to Dashboard</Link>
      <div style={{ marginTop: "20px", marginBottom: "20px", padding: "15px", background: "#f0f0f0", borderRadius: "8px" }}>
        <input placeholder="Name" onChange={e => setName(e.target.value)} style={{ marginRight: "10px" }} />
        <input placeholder="Location" onChange={e => setLocation(e.target.value)} style={{ marginRight: "10px" }} />
        <input type="number" placeholder="Area (sq km)" onChange={e => setArea(e.target.value)} style={{ marginRight: "10px" }} />
        <button onClick={handleAdd}>Add Forest</button>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#4caf50", color: "white" }}>
            <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Name</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Location</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Area (sq km)</th>
          </tr>
        </thead>
        <tbody>
          {forests.map(f => (
            <tr key={f.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: "10px" }}>{f.id}</td>
              <td style={{ padding: "10px" }}>{f.name}</td>
              <td style={{ padding: "10px" }}>{f.location}</td>
              <td style={{ padding: "10px" }}>{f.area}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Forests;
