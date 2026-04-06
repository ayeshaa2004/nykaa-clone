import React from "react";
import NavParticularItem from "./NavParticularItem.js";
import "./NavCategories.css";
import BeautyAdviceComp from "./BeautyAdviceComp.js";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

function NavCategories() {
  const menu = [
    {
      title: "Makeup",
      items: ["Foundation", "Blush", "Compact"],
    },
    {
      title: "Skin",
      items: ["Face Wash", "Moisturizer"],
    },
  ];
  const fashionMenu = [
    {
      title: "Women",
      items: [
        "Indianwear",
        "Westernwear",
        "Footwear",
        "Bags",
        "Lingerie",
        "Sportswear",
        "Sleep & Lounge",
        "Jewellery",
        "Watches",
        "Accessories",
      ],
    },
    {
      title: "Men",
      items: [
        "Topwear",
        "Bottomwear",
        "Ethnicwear",
        "Footwear",
        "Athleisure",
        "Watches",
        "Bags",
      ],
    },
  ];
  return (
    <div className="main__navdiv">
      <div className="second__navdiv">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/00/Nykaa_New_Logo.svg"
          className="nav__icon" alt="img"
        ></img>
        <div className="div__category">
          <span className="visibilityclass">Categories</span>
          <span className="visibilityclass">Brands</span>
          <NavParticularItem category="Luxe" itemsArr={menu} />
          <NavParticularItem category="Nykaa Fashion" itemsArr={fashionMenu} />
          <BeautyAdviceComp category="Beauty Advice" />
          <div className="iconandinput">
            <SearchOutlinedIcon className="navsearch__icon" />
            <input placeholder="Search on Nykaa" className="nav__search" />
          </div>
          <button className="signin__btn">Sign In</button>
          <ShoppingBagOutlinedIcon className="bagicon" />
        </div>
      </div>
    </div>
  );
}

export default NavCategories;
