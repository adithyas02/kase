import React, { useEffect, useState } from "react";
import axios from "axios";
import Slider from "../components/slider/Slider";
import NewsCard from "../components/newscard/NewsCard";
import Categories from "../components/categories/Categories";
import Footer from "../components/footer/Footer";

function Home({ lang }) {
  const [category, setCategory] = useState("All");
  const [news, setNews] = useState([]);

  // ⭐ ADD LABELS HERE (YOU FORGOT THIS EARLIER)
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

  // Keywords for filtering
  const keywords = {
  Sports: [
    "sport", "game", "match", "athlete", "team", "score",
    "cricket", "football", "soccer", "tennis", "badminton",
    "tournament", "world cup", "fifa", "ipl"
  ],
  Politics: [
    "politics", "government", "minister", "election", "vote",
    "president", "prime minister", "parliament", "campaign"
  ],
  Technology: [
    "tech", "technology", "software", "hardware", "AI", "robot",
    "app", "device", "engineering", "innovation"
  ],
  Entertainment: [
    "movie", "film", "actor", "music", "bollywood", "hollywood",
    "cinema", "song", "celebrity", "series", "show"
  ],
};

  // Fetch news
  const fetchNews = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/news?lang=${lang}`);
      let articles = res.data;

      if (category !== "All") {
  const selectedKeywords = keywords[category];

  articles = articles.filter((item) => {
    const title = (item.title ?? "").toLowerCase();
    const desc = (item.description ?? "").toLowerCase();
    const text = title + " " + desc;

    return selectedKeywords.some((word) =>
      text.includes(word.toLowerCase())
    );
  });

  // ⭐ If no articles matched → show first 8 anyway
  if (articles.length === 0) {
    articles = res.data.slice(0, 8);
  }
}


      setNews(articles);
    } catch (err) {
      console.log("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [category, lang]);

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "auto" }}>

      {/* SLIDER */}
      <Slider
        headline="Breaking News: India launches new satellite"
        image="https://images.unsplash.com/photo-1557683316-973673baf926?q=80"
      />

      {/* CATEGORY HEADING */}
      <h2 style={{ marginTop: "30px" }}>Categories</h2>
      <div style={{ height: "20px" }}></div>

      {/* CATEGORIES */}
      <Categories
        selectedCategory={category}
        onChangeCategory={(cat) => setCategory(cat)}
        lang={lang}
      />

      {/* DYNAMIC CATEGORY TITLE */}
      <h2 style={{ marginTop: "20px" }}>
        {lang === "ml"
          ? `${labels.ml[category]} വാർത്തകൾ`
          : lang === "ta"
          ? `${labels.ta[category]} செய்திகள்`
          : `${labels.en[category]} News`}
      </h2>

      {/* NEWS LIST */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {news.map((item, i) => (
          <NewsCard
            key={i}
            title={item.title}
            excerpt={item.description}
            image={item.image}
            slug={item.url}
          />
        ))}

        {news.length === 0 && (
          <p style={{ fontSize: "18px", marginTop: "20px" }}>
            No news available for this category.
          </p>
        )}
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default Home;
