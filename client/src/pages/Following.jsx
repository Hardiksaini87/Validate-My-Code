import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Following.css";

function Following() {
  const navigate = useNavigate();
  const [pens, setPens] = useState([]);

 useEffect(() => {
  console.log("👉 useEffect chala");

  const mockPens = [
    {
      _id: "1",
      title: "Animated Login Form",
      author: "John Doe",
      previewImg: "https://via.placeholder.com/400x200?text=Pen+1",
      likes: 125,
      comments: 14,
    },
    {
      _id: "2",
      title: "Responsive Navbar",
      author: "Jane Smith",
      previewImg: "https://via.placeholder.com/400x200?text=Pen+2",
      likes: 87,
      comments: 9,
    },
    {
      _id: "3",
      title: "CSS Glassmorphism Card",
      author: "Alex Johnson",
      previewImg: "https://via.placeholder.com/400x200?text=Pen+3",
      likes: 210,
      comments: 31,
    },
  ];

  setPens(mockPens);
  console.log("👉 Pens set hue:", mockPens);
}, []);


  return (
  <div className="following-page">
    <h1>Following</h1>
    <p style={{color: "yellow"}}>Pens length: {pens.length}</p>
    {pens.length === 0 ? (
      <p className="empty-message">You are not following anyone yet.</p>
    ) : (
      <div className="pens-grid">
        {pens.map((pen) => (
          <div key={pen._id} className="pen-card">
            <h3>{pen.title}</h3>
            <p>{pen.author}</p>
          </div>
        ))}
      </div>
    )}
  </div>
);
}

export default Following;
