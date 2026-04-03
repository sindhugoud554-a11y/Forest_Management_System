import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8081/api/incidents').then(res => setIncidents(res.data));
  }, []);

  const handleAdd = () => {
    axios.post('http://localhost:8081/api/incidents', { type, description })
      .then(res => setIncidents([...incidents, res.data]));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>⚠️ Manage Incidents</h2>
      <Link to="/dashboard">Back to Dashboard</Link>
      <div style={{ marginTop: "20px", marginBottom: "20px", padding: "15px", background: "#f0f0f0", borderRadius: "8px" }}>
        <input placeholder="Type (e.g. Fire, Poaching)" onChange={e => setType(e.target.value)} style={{ marginRight: "10px" }} />
        <input placeholder="Description" onChange={e => setDescription(e.target.value)} style={{ marginRight: "10px", width: "400px" }} />
        <button onClick={handleAdd}>Add Incident</button>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f44336", color: "white" }}>
            <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Type</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Description</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Reported Date</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map(i => (
            <tr key={i.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: "10px" }}>{i.id}</td>
              <td style={{ padding: "10px" }}>{i.type}</td>
              <td style={{ padding: "10px" }}>{i.description}</td>
              <td style={{ padding: "10px" }}>{i.reportedDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Incidents;
