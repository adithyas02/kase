import React from "react";
import "./Slider.css";

const Slider = ({ headline , image}) => {
  return (
    <div className="news-banner">
      <img
        src={image ?? "https://images.unsplash.com/photo-1557683316-973673baf926?q=80"}
        alt="breaking news"
        className="banner-img"
      />

      <div className="banner-overlay">
        <h1 className="banner-text">{headline}</h1>
      </div>
    </div>
  );
};

export default Slider;
