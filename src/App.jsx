import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import FishLogisticsHome from './pages/FishLogisticsHome';
import TFKGlobalHome from './pages/TFKGlobalHome';
import WilliesLogisticsHome from './pages/WilliesLogisticsHome';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/willies-logistics" replace />} />
        <Route path="/fish-logistics" element={<FishLogisticsHome />} />
        <Route path="/tfk-global" element={<TFKGlobalHome />} />
        <Route path="/willies-logistics" element={<WilliesLogisticsHome />} />
      </Routes>
    </Router>
  );
}

export default App;
