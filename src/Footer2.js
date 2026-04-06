import React from "react";
import nykaimg from "./nykalogo2nd.png";
import "./Footer2.css";

function Footer2() {
  return (
    <div className="footerwholediv">
      <div className="eachfootercolumn">
        <img src={nykaimg} className="footerLogo1" alt="nykaimg"></img>
        <div>
          <p>Who are we?</p>
          <p>Careers</p>
          <p>Authenticity</p>
          <p>Press</p>
          <p>Testimonials</p>
          <p>Nykaa CSR</p>
          <p>Sustainability</p>
          <p>Responsible Disclosure</p>
          <p>Investor Relations</p>
          <p>Link to Smart ODR</p>
        </div>
      </div>
      <div className="eachfootercolumn">
        <p className="headings">Help</p>
        <div>
          <p>Contact Us</p>
          <p>Frequently asked questions</p>
          <p>Store Locator</p>
          <p>Cancellation & Return</p>
          <p>Shipping & Delivery</p>
          <p>Sell on Nykaa</p>
        </div>
      </div>
      <div className="eachfootercolumn">
        <p className="headings">Inspire Me</p>
        <div>
          <p>Beauty Book</p>
          <p>Games Board</p>
          <p>Buying Guides</p>
        </div>
      </div>
      <div className="eachfootercolumn">
        <p className="headings">Quick Links</p>
        <div>
          <p>Offer Zone</p>
          <p>New Launches</p>
          <p>Nykaa Man</p>
          <p>Nykaa Fashion</p>
          <p>Nykaa Pro</p>
          <p>Sitemap</p>
        </div>
      </div>
      <div className="eachfootercolumn">
        <p className="headings"> Top Categories</p>
        <div>
          <p>Makeup</p>
          <p>Skin</p>
          <p>Hair</p>
          <p>Bath & Body</p>
          <p>Appliances</p>
          <p>Mom and Baby</p>
          <p>Health & Wellness</p>
          <p>Fragrance</p>
          <p>Natural</p>
          <p>Luxe</p>
        </div>
      </div>
    </div>
  );
}

export default Footer2;
