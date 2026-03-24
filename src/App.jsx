import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import FishLogisticsHome from './pages/FishLogisticsHome';
import TFKGlobalHome from './pages/TFKGlobalHome';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/tfk-global" replace />} />
        <Route path="/fish-logistics" element={<FishLogisticsHome />} />
        <Route path="/tfk-global" element={<TFKGlobalHome />} />
      </Routes>
    </Router>
  );
}

export default App;
