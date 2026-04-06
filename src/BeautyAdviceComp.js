import React from "react";
import { useState } from "react";
import "./dropdown.css";

function BeautyAdviceComp({ category }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="nav-item visibilityclass"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {category}
      {open && (
        <div className="dropdown ">
          <img
            src="https://i.pinimg.com/474x/95/66/db/9566db13d8ee34a4c2a54eed1e2cb830.jpg"
            alt="advicepic"
            className="beautyadviceimg"
          ></img>
          <img
            src="https://i.pinimg.com/236x/45/65/09/4565092979003fb30fc8b4cf373ce729.jpg"
            alt="advicepic"
            className="beautyadviceimg"
          ></img>
        </div>
      )}
    </div>
  );
}

export default BeautyAdviceComp;
