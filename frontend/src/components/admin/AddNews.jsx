import React, { useState } from "react";

import axios from "axios";

const AddNews = () => {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("General");
  const [tags, setTags] = useState("");
  const [image, setImage] = useState(null);
  const [content, setContent] = useState("");

  // SLUG auto-generate when typing title
  const handleTitleChange = (e) => {
    const value = e.target.value;
    setTitle(value);
    setSlug(value.toLowerCase().replace(/ /g, "-"));
  };

  

const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", title);
  formData.append("slug", slug);
  formData.append("excerpt", excerpt);
  formData.append("category", category);
  formData.append("tags", tags);
  formData.append("image", image);
  formData.append("content", content);

  try {
    const response = await axios.post(
      "http://localhost:5000/api/news",
      formData,
      {
        headers: 
        { "Content-Type": "multipart/form-data" ,
        "x-auth-token": localStorage.getItem("token")
      }}
    );

    alert("News added successfully!");
    console.log("Server Response:", response.data);

  } catch (error) {
    console.error("Add News Error:", error);
    alert("Failed to add news");
  }
};



  return (
    <div style={{ padding: "30px", maxWidth: "700px", margin: "auto" }}>
      <h2>Add News Article</h2>

      <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
        
        {/* Title */}
        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          required
          style={inputStyle}
        />

        {/* Slug */}
        <label>Slug (auto)</label>
        <input
          type="text"
          value={slug}
          readOnly
          style={{ ...inputStyle, backgroundColor: "#f5f5f5" }}
        />

        {/* Excerpt */}
        <label>Excerpt</label>
        <textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          rows="3"
          required
          style={textareaStyle}
        />

        {/* Category */}
        <label>Category</label>
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          style={inputStyle}
        >
          <option>General</option>
          <option>Sports</option>
          <option>Politics</option>
          <option>Technology</option>
          <option>Entertainment</option>
        </select>

        {/* Tags */}
        <label>Tags (comma separated)</label>
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          style={inputStyle}
        />

        {/* Image Upload */}
        <label>Upload Image</label>
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          style={inputStyle}
        />

        {/* Content */}
        <label>Full Article Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="8"
          required
          style={textareaStyle}
        />

        {/* Submit */}
        <button 
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Add News
        </button>

      </form>
    </div>
  );
};

// Input styles
const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0 15px 0",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const textareaStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0 15px 0",
  borderRadius: "5px",
  border: "1px solid #ccc"
};




export default AddNews;
