import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import Forests from './Forests';
import Animals from './Animals';
import Incidents from './Incidents';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/forests" element={<Forests />} />
        <Route path="/animals" element={<Animals />} />
        <Route path="/incidents" element={<Incidents />} />
      </Routes>
    </Router>
  );
}
export default App;