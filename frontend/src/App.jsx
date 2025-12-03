import { useState } from "react";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/Home";
import SingleNews from "./pages/SingleNews.jsx";
import Login from "./components/admin/Login.jsx";
import AddNews from "./components/admin/AddNews.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { Routes, Route } from "react-router-dom";

import "./App.css";

function App() {
  const [lang, setLang] = useState("en");

  return (
    <>
      <Navbar lang={lang} onChangeLang={setLang} />

      <Routes>
        <Route path="/" element={<Home lang={lang} />} />
        <Route path="/news/:slug" element={<SingleNews />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/add-news" element={<AddNews />} />
      </Routes>
    </>
  );
}

export default App;
