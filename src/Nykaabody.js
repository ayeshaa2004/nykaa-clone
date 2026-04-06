import React from "react";
import "./nykaabody.css";
import Shoppingcomp from "./Shoppingcomp";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Offerscomp from "./Offerscomp";
import MarkdownItems from "./MarkdownItems";

function Nykaabody() {
  const NextArrow = ({ onClick }) => {
    return (
      <div className="custom-arrow next" onClick={onClick}>
        ❯
      </div>
    );
  };

  const PrevArrow = ({ onClick }) => {
    return (
      <div className="custom-arrow prev" onClick={onClick}>
        ❮
      </div>
    );
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  const offerimgs = [
    {
      img: "https://images-static.nykaa.com/uploads/352a98ac-da78-4fb2-a0e2-3a6d6e11d124.jpeg?tr=cm-pad_resize,w-750",
      offertext: "Up To 10% Off",
      giftOffer: "Free Gift On 699",
    },
    {
      img: "https://images-static.nykaa.com/uploads/03278c76-48ed-4072-bac0-1b003191264e.jpeg?tr=cm-pad_resize,w-750",
      offertext: "Mini Lip @1150",
      giftOffer: "Full-size Gift On 5000",
    },
    {
      img: "https://images-static.nykaa.com/uploads/faaf1967-f9cf-4cd8-97fb-f99dbb55c3d7.jpeg?tr=cm-pad_resize,w-750",
      offertext: "Up To 25% Off",
      giftOffer: "On Bestseller Skus",
    },
    {
      img: "https://images-static.nykaa.com/uploads/77650aba-e3c2-4ac4-83f9-e1846505a2f6.jpeg?tr=cm-pad_resize,w-750",
      offertext: "On 6000:Unlock",
      giftOffer: "3 Free Mini Gifts",
    },
    {
      img: "https://images-static.nykaa.com/uploads/78cd9975-9b3f-4839-be2e-e36bb8574bab.jpeg?tr=cm-pad_resize,w-750",
      offertext: "Up To 35% Off",
      giftOffer: "On Entire Brand",
    },
    {
      img: "https://images-static.nykaa.com/uploads/aea9f481-9371-46fe-b0b5-20391bbb4f9a.png?tr=cm-pad_resize,w-750",
      offertext: "Up To 35% Off",
      giftOffer: "On Makeup Bestsellers",
    },
    {
      img: "https://images-static.nykaa.com/uploads/ce5f70a3-9536-44b8-ab7d-3ec363826a19.jpeg?tr=cm-pad_resize,w-750",
      offertext: "Up To 20% off",
      giftOffer: "On Internet's Favs",
    },
    {
      img: "https://images-static.nykaa.com/uploads/6b9f0805-1537-41c2-8735-de1f9c29dd32.jpeg?tr=cm-pad_resize,w-750",
      offertext: "Flat 10% Off",
      giftOffer: "Derm-approved Summer Care",
    },
    {
      img: "https://images-static.nykaa.com/uploads/a21b65c9-3f90-47f8-af83-fbd1c1bedad1.jpeg?tr=cm-pad_resize,w-750",
      offertext: "Mini 20%",
      giftOffer: "Free Gift On 349+",
    },
  ];

  const markdownItemsContents = [
    {
      img: "https://images-static.nykaa.com/uploads/750a8c10-4529-4880-8452-2722e86e7b3a.jpeg?tr=cm-pad_resize,w-450",
      offer: "Up To 50% Off",
      brandinfo: "On Entire Brand",
    },
    {
      img: "https://images-static.nykaa.com/uploads/e5289499-08a0-41d3-a684-4c39401b85e0.jpeg?tr=cm-pad_resize,w-450",
      offer: "Flat 10% Off",
      brandinfo: "On Entire Brand",
    },
    {
      img: "https://images-static.nykaa.com/uploads/476ff290-9362-47e8-bc98-8666f728a69e.png?tr=cm-pad_resize,w-450",
      offer: "Flat 25% Off",
      brandinfo: "On Bestsellers",
    },
    {
      img: "https://images-static.nykaa.com/uploads/6edea672-80a2-49f4-abba-50063999d65d.jpeg?tr=cm-pad_resize,w-450",
      offer: "Up To 15% Off",
      brandinfo: "Summer Essentials",
    },
    {
      img: "https://images-static.nykaa.com/uploads/feb4baa2-4c88-4d34-aecd-4828d3caddf8.jpeg?tr=cm-pad_resize,w-450",
      offer: "Up To 30% Off",
      brandinfo: "On Entire Range",
    },
    {
      img: "https://images-static.nykaa.com/uploads/1e34f4cb-36dd-4ed6-9a46-020761631b29.jpeg?tr=cm-pad_resize,w-450",
      offer: "Min.25% Off",
      brandinfo: "On Bestsellers",
    },
    {
      img: "https://images-static.nykaa.com/uploads/02a9f4dc-1837-4291-b427-ab60cd4ce963.png?tr=cm-pad_resize,w-450",
      offer: "Up To 50% Off",
      brandinfo: "On Entire Brand",
    },
    {
      img: "https://images-static.nykaa.com/uploads/0a58313a-302f-4207-89d7-4d55d4484605.jpeg?tr=cm-pad_resize,w-450",
      offer: "Iconic Duo",
      brandinfo: "Summer Essentials",
    },
    {
      img: "https://images-static.nykaa.com/uploads/93cae77e-b2c3-4ac6-af3d-18ec7b6a55d9.jpeg?tr=cm-pad_resize,w-450",
      offer: "Up To 20% Off",
      brandinfo: "Extra 5% on 649+",
    },
    {
      img: "https://images-static.nykaa.com/uploads/f9fff34a-3ba4-4842-a343-7eead1abe8b7.jpeg?tr=cm-pad_resize,w-450",
      offer: "Up To 30% Off",
      brandinfo: "Buy 2 Get Extra 10% Off",
    },
    {
      img: "https://images-static.nykaa.com/uploads/c7788086-1c17-4b9f-ab3f-7c8bf32271c6.jpeg?tr=cm-pad_resize,w-450",
      offer: "Gift Worth 2900",
      brandinfo: "On Orders 4500",
    },
  ];

  return (
    <>
      <div className="nykaabody__div">
        <img
          src="https://images-static.nykaa.com/uploads/74ea21b4-a9aa-4d99-9b84-61d0a5e8f05b.jpg?tr=cm-pad_resize,w-1800"
          className="banner__img" alt="img"
        ></img>
        <img
          src="https://images-static.nykaa.com/uploads/a1d23c53-c5c5-45ca-ad99-73e7c0aabe36.gif"
          className="banner__gif" alt="img"
        ></img>
      </div>
      {/* <Slider {...settings}> */}
      <div className="shopping__divstyle">
        <Slider {...settings}>
          <div>
            <Shoppingcomp
              img="https://images-static.nykaa.com/uploads/b386979e-066b-4299-9bab-a66ebb6b72b6.jpg?tr=cm-pad_resize,w-225"
              item="Makeup"
            />
          </div>
          <div>
            <Shoppingcomp
              img="https://images-static.nykaa.com/uploads/a1c017c7-a38f-42a7-8521-79486295cdb0.jpg?tr=cm-pad_resize,w-225"
              item="Skin"
            />
          </div>
          <div>
            <Shoppingcomp
              img="https://images-static.nykaa.com/uploads/32342e96-b2d1-4fec-96db-8e94085b7989.jpg?tr=cm-pad_resize,w-225"
              item="Hair"
            />
          </div>
          <div>
            <Shoppingcomp
              img="https://images-static.nykaa.com/uploads/1a2bb8ae-3d46-4081-8890-f4456ebc30e1.jpg?tr=cm-pad_resize,w-225"
              item="Bath & Body"
            />
          </div>
          <div>
            <Shoppingcomp
              img="https://images-static.nykaa.com/uploads/d75f06d3-d108-42fa-a20e-f374d9f268ac.jpg?tr=cm-pad_resize,w-225"
              item="Fragrance"
            />
          </div>
          <div>
            <Shoppingcomp
              img="https://images-static.nykaa.com/uploads/63157172-e60c-4627-8abc-ea65b2ac9ef3.jpg?tr=cm-pad_resize,w-225"
              item="Appliances"
            />
          </div>
          <div>
            <Shoppingcomp
              img="https://images-static.nykaa.com/uploads/e920ab00-ca74-439e-907c-e826dfac35f5.jpg?tr=cm-pad_resize,w-225"
              item="Wellness"
            />
          </div>
        </Slider>
      </div>
      {/* </Slider> */}
      <img
        src="https://images-static.nykaa.com/uploads/3b7f518c-6978-4975-9168-207e77fed6c9.jpg?tr=cm-pad_resize,w-1800"
        className="offers__img" alt="img"
      ></img>
      <div className="eachOffer__img">
        {offerimgs.map((img) => (
          <Offerscomp
            img={img.img}
            offertext={img.offertext}
            giftOffer={img.giftOffer}
          />
        ))}
      </div>
      <div className="markdownitems__div">
        <img src="https://images-static.nykaa.com/uploads/68be0a3b-f541-416b-ae11-af63fcdb342b.jpg?tr=cm-pad_resize,w-1800" alt="img"></img>
        <div className="markdownitems__styling">
          {markdownItemsContents.map((item) => (
            <MarkdownItems
              img={item.img}
              offer={item.offer}
              brandinfo={item.brandinfo}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Nykaabody;
