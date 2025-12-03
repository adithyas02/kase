import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function SingleNews() {
  const { slug } = useParams();  // FIXED
  const [news, setNews] = useState(null);

  const fetchSingleNews = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/news/${slug}`);  // FIXED
      setNews(res.data);
    } catch (err) {
      console.log("Single article error:", err);
    }
  };

  useEffect(() => {
    fetchSingleNews();
  }, [slug]);

  if (!news) return <h2 style={{ padding: "20px" }}>Loading...</h2>;

  return (
    <div
      style={{
    padding: "20px",
    maxWidth: "900px",
    margin: "auto",
    background: "white",
    borderRadius: "16px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
    marginTop: "25px",
    marginBottom: "25px",
  }}
>

      <h1 style={{ marginBottom: "10px", color: "#4C6FFF" }}>
      {news.title}
      </h1>

      <p style={{ color: "#888", marginBottom: "20px" }}>
      {news.category} • {new Date(news.createdAt).toLocaleString()}
      </p>




      {news.image && (
        <img
  src={`http://localhost:5000${news.image}`}
  alt="news"
  style={{
    width: "100%",
    borderRadius: "12px",
    marginBottom: "25px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  }}
/>

      )}

      <p><b>Category:</b> {news.category}</p>
      <p><i>Published on: {new Date(news.createdAt).toLocaleString()}</i></p>

      <h3 style={{ marginTop: "20px" }}>Full Article</h3>
      <p style={{ lineHeight: "1.8", fontSize: "17px" }}>
      {news.content}
      </p>

    </div>
  );
}

export default SingleNews;
