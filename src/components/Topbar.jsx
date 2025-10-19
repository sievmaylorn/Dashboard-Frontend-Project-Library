import React from "react";
import { FiSearch } from "react-icons/fi"; // ✅ Import search icon
import "./Topbar.css";

function Topbar() {
  return (
    <div className="topbar">
      <div className="search-container">
        <FiSearch className="search-icon" /> {/* Search icon */}
        <input
          type="text"
          placeholder="Search..."
          className="search-bar"
        />
      </div>
      <div className="profile">
        <img
          src="https://i.pinimg.com/736x/53/47/84/5347845877dd9f9998a0dbb9353f75e0.jpg"
          alt="Profile"
          className="avatar"
        />
        <span>Ada Lovelace</span>
      </div>
    </div>
  );
}

export default Topbar;
