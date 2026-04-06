import React from "react";
import img from "./image.png";
import "./categorieswise.css";

function Categorieswise() {
  return (
    <div style={{ display: "flex", borderTop: "0.5px solid #d6d6d6" }}>
      <div className="categories__div">
        <p className="eachitem">Makeup</p>
        <p className="eachitem">Skin</p>
        <p className="eachitem">Hair</p>
        <p className="eachitem">Appliances</p>
        <p className="eachitem">Bath & Body</p>
        <p className="eachitem">Natural</p>
        <p className="eachitem">Mom & Baby</p>
        <p className="eachitem">Health & Wellness</p>
        <p className="eachitem">Men</p>
        <p className="eachitem">Fragnance</p>
        <p className="eachitem">Lingerie & Accessories</p>
        <img src={img} alt="categoriess"></img>
      </div>
    </div>
  );
}

export default Categorieswise;
