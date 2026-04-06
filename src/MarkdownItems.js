import React from "react";
import "./markdownitems.css";

function MarkdownItems({ img, offer, brandinfo }) {
  return (
    <div className="markdownitems__style">
      <img src={img} className="markdownitems__img" alt="img"></img>
      <h3 className="markdownitems__title">{offer}</h3>
      <p className="markdownitems__info">{brandinfo}</p>
    </div>
  );
}

export default MarkdownItems;
