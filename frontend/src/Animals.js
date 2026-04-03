import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Animals() {
  const [animals, setAnimals] = useState([]);
  const [species, setSpecies] = useState('');
  const [population, setPopulation] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8081/api/animals').then(res => setAnimals(res.data));
  }, []);

  const handleAdd = () => {
    axios.post('http://localhost:8081/api/animals', { species, population: parseInt(population), status })
      .then(res => setAnimals([...animals, res.data]));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>🐾 Manage Animals</h2>
      <Link to="/dashboard">Back to Dashboard</Link>
      <div style={{ marginTop: "20px", marginBottom: "20px", padding: "15px", background: "#f0f0f0", borderRadius: "8px" }}>
        <input placeholder="Species" onChange={e => setSpecies(e.target.value)} style={{ marginRight: "10px" }} />
        <input type="number" placeholder="Population" onChange={e => setPopulation(e.target.value)} style={{ marginRight: "10px" }} />
        <input placeholder="Status" onChange={e => setStatus(e.target.value)} style={{ marginRight: "10px" }} />
        <button onClick={handleAdd}>Add Animal</button>
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#4caf50", color: "white" }}>
            <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Species</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Population</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {animals.map(a => (
            <tr key={a.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: "10px" }}>{a.id}</td>
              <td style={{ padding: "10px" }}>{a.species}</td>
              <td style={{ padding: "10px" }}>{a.population}</td>
              <td style={{ padding: "10px" }}>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default Animals;
