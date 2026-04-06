import React from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TwitterIcon from "@mui/icons-material/Twitter";
import PinterestIcon from "@mui/icons-material/Pinterest";
import "./Footer3.css";

function Footer3() {
  return (
    <div className="Footer3wholediv">
      <div className="eachdiv">
        <img src="https://adn-static2.nykaa.com/media/wysiwyg/2021/Free-shipping.svg" alt="img"></img>
        <div className="innerdiv">
          <p className="title">free shipping</p>
          <p className="abouttitle">On Orders Above 299</p>
        </div>
      </div>
      <div className="eachdiv">
        <img src="https://adn-static2.nykaa.com/media/wysiwyg/2021/return_accepted.svg" alt="img"></img>
        <div className="innerdiv">
          <p className="title">easy returns</p>
          <p className="abouttitle">15-Day Return Policy</p>
        </div>
      </div>
      <div className="eachdiv ">
        <img src="https://adn-static2.nykaa.com/media/wysiwyg/2021/Authenticity.svg" alt="img"></img>
        <div className="innerdiv">
          <p className="title">100% authentic</p>
          <p className="abouttitle">Products Sourced Directly</p>
        </div>
      </div>
      <div className="eachdiv onphone-width">
        <img src="https://adn-static2.nykaa.com/media/wysiwyg/2021/Brands.svg" alt="img"></img>
        <div className="innerdiv">
          <p className="title">1900+ brands</p>
          <p className="abouttitle">1.2 Lakh+ Products</p>
        </div>
      </div>
      <div className="onphone-width">
        <p>
          Show us some love <FavoriteIcon sx={{ fontSize: 15 }} /> on social
          media
        </p>
        <div className="innerdiv2 ">
          <InstagramIcon />
          <FacebookIcon />
          <YouTubeIcon />
          <TwitterIcon />
          <PinterestIcon />
        </div>
      </div>
    </div>
  );
}

export default Footer3;
