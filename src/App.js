// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import SubjectPage from './pages/SubjectPage';
import AdminPage from './pages/AdminPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Simple navigation bar */}
        <nav>
          <ul>
            <li>
              <Link to="/">Student View (CS)</Link>
            </li>
            <li>
              <Link to="/admin">Admin Upload</Link>
            </li>
          </ul>
        </nav>

        {/* This is where the pages will be swapped */}
        <Routes>
          <Route path="/" element={<SubjectPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;