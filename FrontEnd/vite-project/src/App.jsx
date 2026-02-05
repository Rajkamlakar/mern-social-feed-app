import React from "react";
import { Routes, Route } from "react-router-dom";
import CreatePost from "./pages/CreatePost.jsx";
import Feed from "./pages/Feed.jsx";
import "./index.css";

const App = () => {
  return (
    <Routes>
      <Route path="/create-post" element={<CreatePost />} />
      <Route path="/feed" element={<Feed />} />
    </Routes>
  );
};

export default App;
