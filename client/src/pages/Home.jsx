import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';

const Home = () => (
  <div className="home-container">
    <div className="overlay"></div>
    <div className="content">
      <h1 className="brand">VALIDATE MY CODE</h1>
      <h2 className="tagline">Code. Test. Share.</h2>
      <p className="description">
        Build, preview and debug your HTML, CSS & JavaScript in real time.
      </p>
      <Link to="/pen" className="cta-button">
        Create New Pen
      </Link>
    </div>
  </div>
);

export default Home;
