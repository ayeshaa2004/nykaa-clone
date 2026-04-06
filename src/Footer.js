import React from "react";
import EmailIcon from "@mui/icons-material/Email";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import googleimg from "./googleimg.png";
import appstoreimg from "./appstore.png";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import "./Footer.css";

function Footer() {
  return (
    <div className="outerFooterdiv">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "5px",
          width: "33%",
        }}
      >
        <div className="email__div">
          <EmailIcon />
          <p>Get special discount on your inbox</p>
        </div>
        <div className="input__div">
          <input placeholder="Your Email"></input>
          <button>SEND</button>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "5px",
          width: "33%",
          alignItems: "center",
        }}
      >
        <div className="downloadapp__div">
          <PhoneAndroidIcon />
          <p>EXPERIANCE THE NYKAA MOBILE APP</p>
        </div>
        <div className="imgs__div">
          <img
            src={googleimg}
            className="googleplay__img"
            alt="googleimg"
          ></img>
          <img
            src={appstoreimg}
            className="playstore__img"
            alt="googleimg"
          ></img>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "33%",
        }}
      >
        <div className="contactdetails__div">
          <LocalPhoneIcon />
          <p>FOR ANY HELP, YOU MAY CALL US AT 1800-267-4444</p>
        </div>
        <p>(All days,8 AM to 10 PM)</p>
      </div>
    </div>
  );
}

export default Footer;
