import React from "react";
import "./Navbar.scss";
import DateTime from "./DateTime";

const Navbar = () => {
  return (
    <nav>
      <div className="left-section sections">
        <div className="item">
          <img src="navbar-icon/apple.svg" alt="apple logo" />
        </div>
        <div className="item">
          <p className="bold">Reminders</p>
        </div>
        <div className="item">
          <p>File</p>
        </div>
        <div className="item">
          <p>Edit</p>
        </div>
        <div className="item">
          <p>Window</p>
        </div>
        <div className="item">
          <p>Help</p>
        </div>
        <div className="item">
          <p>Terminal</p>
        </div>
      </div>
      <div className="right-section sections">
        <div className="item">
          <img src="navbar-icon/battery.png" alt="apple logo" />
        </div>
        <div className="item">
          <img src="navbar-icon/wifi.svg" alt="apple logo" />
        </div>
        <div className="item">
          <img src="navbar-icon/search.png" alt="apple logo" />
        </div>
        <div className="item">
          <img src="navbar-icon/bell.png" alt="apple logo" />
        </div>
        <div className="item">
          <DateTime/>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
