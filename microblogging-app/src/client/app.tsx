import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import Home from './pages/Home';
import Login from './pages/Login';
import UserProfile from './pages/UserProfile';

const App: React.FC = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/user/:username" element={<UserProfile />} />
    </Routes>
  </Router>
);

const container = document.getElementById('root')!;
createRoot(container).render(<App />);