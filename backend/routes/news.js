const express = require('express');
const axios = require('axios');

const router = express.Router();

// All Indian + Worldwide news
router.get("/", async (req, res) => {
  try {
    const lang = req.query.lang || "en";

    const response = await axios.get("https://gnews.io/api/v4/top-headlines", {
      params: {
        token: process.env.NEWS_API_KEY,
        lang: lang,
        country: "in",
      },
    });

    res.json(response.data.articles);
  } catch (err) {
    res.status(500).json({ message: "Error fetching news" });
  }
});


// Kerala news
router.get('/kerala', async (req, res) => {
  try {
    const apiKey = process.env.NEWS_API_KEY;

    const response = await axios.get(
      'https://gnews.io/api/v4/search',
      {
        params: {
          q: "Kerala OR Kochi OR Thiruvananthapuram OR Kozhikode OR Kannur",
          lang: "en",
          token: apiKey,
        },
      }
    );

    res.json(response.data.articles);
  } catch (err) {
    console.error("Kerala API Error:", err.response?.data || err.message);
    res.status(500).json({ message: "Error fetching Kerala news" });
  }
});

// Malayalam news
router.get('/malayalam', async (req, res) => {
  try {
    const apiKey = process.env.NEWS_API_KEY;

    const response = await axios.get('https://gnews.io/api/v4/search', {
      params: {
        q: 'Malayalam OR Mathrubhumi OR Manorama',
        lang: 'ml',
        token: apiKey,
      },
    });

    res.json(response.data.articles);
  } catch (err) {
    console.error("Malayalam error:", err.response?.data || err.message);
    res.status(500).json({ message: "Error fetching Malayalam news" });
  }
});

module.exports = router;
