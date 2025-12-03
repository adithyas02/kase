import React from "react";
import "./Categories.css";

function Categories({ selectedCategory, onChangeCategory, lang }) {

  // ⭐ labels MUST be defined BEFORE using it
  const labels = {
    en: {
      All: "All",
      Sports: "Sports",
      Politics: "Politics",
      Technology: "Technology",
      Entertainment: "Entertainment",
    },
    ml: {
      All: "എല്ലാ വാർത്തകളും",
      Sports: "കായികം",
      Politics: "രാഷ്ട്രീയം",
      Technology: "സാങ്കേതികവിദ്യ",
      Entertainment: "വിനോദം",
    },
    ta: {
      All: "அனைத்து செய்திகள்",
      Sports: "விளையாட்டு",
      Politics: "அரசியல்",
      Technology: "தொழில்நுட்பம்",
      Entertainment: "பொழுதுபோக்கு",
    }
  };

  const cats = ["All", "Sports", "Politics", "Technology", "Entertainment"];

  return (
    <div className="categories">
      {cats.map((cat) => (
        <button
          key={cat}
          className={selectedCategory === cat ? "active" : ""}
          onClick={() => onChangeCategory(cat)}
        >
          {labels[lang][cat]}
        </button>
      ))}
    </div>
  );
}

export default Categories;
