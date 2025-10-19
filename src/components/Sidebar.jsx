import React from "react";
import { Link } from "react-router-dom"; // ✅ For routing
import { AiFillHome } from "react-icons/ai";
import { FaUsers, FaRegChartBar, FaCog } from "react-icons/fa";
import { BiLogOut } from "react-icons/bi";
import "./Sidebar.css";
import 'bootstrap/dist/css/bootstrap.min.css';

import { AlertTriangle } from "lucide-react";

import { FaInfoCircle } from "react-icons/fa";



function Sidebar() {
  return (
    <div className="sidebar">
        <h2 className="text-left mb-4 fw-bold text-primary" style={{ display: "flex", alignItems: "center", gap: "5px", width: "80vw" }}>
          <img 
            src="src/pages/mtn.jpg"  // replace with your image path
            alt="Profile" 
            style={{ width: "40px", height: "40px", borderRadius: "50%" }} 
          />
          LibraryMS
      </h2>
      <ul>
        <li className="mt-4">
            <Link 
              to="/" 
              className="sidebar-link d-flex align-items-center gap-2" 
              style={{ textDecoration: 'none' }}>
              <AiFillHome className="icon" /> Dashboard
            </Link>
          </li>


        <li className=" mt-2">
          <Link to="/members" className="sidebar-link d-flex align-items-center gap-2 "
             style={{ textDecoration: 'none' }}>
            <FaUsers className="icon" /> Members
          </Link>
        </li>
        

        <li className=" mt-2">
          <Link to="/borrowed" className="sidebar-link d-flex align-items-center gap-2 "
           style={{ textDecoration: 'none' }}>
            <FaRegChartBar className="icon" /> 
              Borrow & Return
          </Link>
        </li>

        <li className=" mt-2">
            <Link to="/report" className="sidebar-link d-flex align-items-center gap-2 "
             style={{ textDecoration: 'none' }}>
              <AlertTriangle className="icon" /> 
                 Reports
            </Link>
        </li>

        {/* <li className=" mt-2">
          <a href="/sitting" className="sidebar-link  d-flex align-items-center gap-2">
            <FaCog className="icon" /> Settings
          </a>
        </li> */}

        <li className=" mt-2">
          <a href="/about" className="sidebar-link  d-flex align-items-center gap-2"
           style={{ textDecoration: 'none' }}>
           <FaInfoCircle className="icon" /> About Us
          </a>
        </li>
      </ul>

      <button className="logout-btn d-flex align-items-center justify-content-center gap-2 text-center">
         <BiLogOut className="icon" /> Logout
      </button>

    </div>
  );
}

export default Sidebar;
