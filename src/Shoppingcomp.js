import React from "react";
import "./shoppingcomp.css";

function Shoppingcomp({ img, item }) {
  return (
    <div>
      <img src={img} className="shopimg__div" alt="img"></img>
      <p className="item__title">{item}</p>
    </div>
  );
}

export default Shoppingcomp;
