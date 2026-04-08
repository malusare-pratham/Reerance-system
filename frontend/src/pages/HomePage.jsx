import React from "react";
import Navbar from "../components/Navbar/Navbar";
import MainContent from "../components/MainContent/MainContent";
import Footer from "../components/Footer/Footer";
import "./HomePage.css";

const HomePage = () => {
  return (
    <div className="homepage-wrapper">
      {/* 1. Top Navigation Bar */}
      <Navbar />

      {/* 2. Main Body (Search, Categories, Job Cards) */}
      <main className="content-area">
        <MainContent />
      </main>

      {/* 3. Bottom Footer Section */}
      <Footer />
    </div>
  );
};

export default HomePage;
