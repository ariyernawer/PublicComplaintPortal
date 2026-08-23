import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MyComplaints from './components/MyComplain';
import OthersComplaints from './components/OtherComplain';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 font-sans">
        <Routes>
          <Route path="/" element={<MyComplaints />} />
          <Route path="/others" element={<OthersComplaints />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;