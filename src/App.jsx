import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import MembersDashboard from "./pages/MembersDashboard";
import BorrowDashboard from "./pages/BorrowDashboard";

import ReportsForm from "./pages/ReportsForm";
// import "./App.css";

import About from "./pages/About";


import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // for modal functionality
import Topbar from "./components/Topbar";



function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            {/* <Route path="/" element={<Topbar />} /> */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/members" element={<MembersDashboard />} />

            <Route path="/borrowed" element={<BorrowDashboard />} />

            <Route path="/report" element={<ReportsForm />} />

            <Route path="/about" element={<About />} />

            
            
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
