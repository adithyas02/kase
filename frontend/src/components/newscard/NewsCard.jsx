import React from "react";
import { Link } from "react-router-dom";
import "./NewsCard.css";

const NewsCard = ({ title, excerpt, image, slug }) => {
  const isExternal = slug?.startsWith("http"); // check if external URL

  return (
    <div className="news-card">
      <img src={image} alt="news" className="news-img" />

      <div className="news-content">
        <h3>{title}</h3>
        <p>{excerpt}</p>

        {/* External News → open new tab */}
        {isExternal ? (
          <a
            href={slug}
            target="_blank"
            rel="noopener noreferrer"
            className="read-btn"
          >
            Read More
          </a>
        ) : (
          /* Internal News → open React page */
          <Link to={`/news/${slug}`} className="read-btn">
            Read More
          </Link>
        )}
      </div>
    </div>
  );
};

export default NewsCard;
