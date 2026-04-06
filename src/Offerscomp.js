import React from "react";
import "./offerscomp.css"

function Offerscomp({ img, offertext, giftOffer }) {
  return (
    <div className="imageandoffer">
      <img src={img} className="imgstyle" alt="img"></img>
      <h2 className="offertext__style">{offertext}</h2>
      <p className="giftOffer__style">{giftOffer}</p>
    </div>
  );
}

export default Offerscomp;
