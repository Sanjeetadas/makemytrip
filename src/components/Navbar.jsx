import React from 'react';
import './Navbar.css';

const Navbar = () => {
  const navItems = [
    { label: "Flights", icon: "fa-solid fa-plane", active: true },
    { label: "Hotels", icon: "fa-solid fa-hotel" },
    { label: "Homestays", icon: "fa-solid fa-house-chimney" },
    { label: "Holiday Packages", icon: "fa-solid fa-suitcase-rolling" },
    { label: "Trains", icon: "fa-solid fa-train" },
    { label: "Buses", icon: "fa-solid fa-bus" },
    { label: "Cabs", icon: "fa-solid fa-car" },
    { label: "Forex", icon: "fa-solid fa-money-bill-transfer" },
    { label: "Charter Flights", icon: "fa-solid fa-plane-up" },
    { label: "Activities", icon: "fa-solid fa-person-skating" }
  ];

  return (
    <nav className="navbar">
      <div className="nav-top">
        <div className="container">
          <img 
            src="https://imgak.mmtcdn.com/pwa_v3/pwa_hotel_assets/header/mmtLogoWhite.png" 
            alt="MakeMyTrip" 
            className="logo" 
          />
          <div className="nav-top-right">
            <div className="mybiz-box">
              <span className="biz-title">Introducing MyBiz</span>
              <span className="biz-sub">Business Travel Solution</span>
            </div>
            <button className="login-btn">
              <i className="fa-solid fa-user"></i>
              <span>Login or Create Account</span>
            </button>
          </div>
        </div>
      </div>

      <div className="nav-bottom">
        <div className="container">
          <ul className="nav-menu">
            {navItems.map((item, index) => (
              <li key={index} className={`nav-item ${item.active ? 'active' : ''}`}>
                <div className="icon-circle">
                  <i className={`${item.icon}`}></i>
                </div>
                <span className="text">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;