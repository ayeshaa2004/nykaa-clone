import React from "react";
import "./Navbar.css";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

function Navbar() {
  return (
    <div className="navout">
      <div className="navbar__styling">
        <h3 className="navbar__head">Pay Day Sale Is Live</h3>
        <div className="navbar__items">
          <span className="each__item">
            <PhoneAndroidIcon />
            Get App 
          </span>
          <span className="each__item">
            <LocationOnOutlinedIcon /> Store & Events 
          </span>
          <span className="each__item">
            <CardGiftcardIcon /> Gift Card 
          </span>
          <span className="each__item">
            <HelpOutlineIcon />
            Help
          </span>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
