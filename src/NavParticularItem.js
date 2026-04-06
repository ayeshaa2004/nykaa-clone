import React from "react";
import { useState } from "react";
import "./dropdown.css";

function NavParticularItem({ itemsArr, category,className }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="nav-item visibilityclass"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {category}
      {open && (
        <div className="dropdown">
          {itemsArr.map((section, index) => (
            <div>
              <h3>{section.title}</h3>

              {section.items.map((item, i) => (
                <p>{item}</p>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NavParticularItem;
