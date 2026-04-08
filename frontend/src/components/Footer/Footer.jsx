import React from "react";
import { Globe, Camera, MessageCircle, Share2 } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="naukri-footer">
      <div className="footer-container">
        {/* Left Section: Logo & Social */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="brand-text">Devotra</span>
          </div>
          <p className="connect-text">Connect with us</p>
          <div className="social-links">
            <a href="#"><Globe size={20} /></a>
            <a href="#"><Camera size={20} /></a>
            <a href="#"><MessageCircle size={20} /></a>
            <a href="#"><Share2 size={20} /></a>
          </div>
        </div>

        {/* Center Sections: Links */}
        <div className="footer-links-grid">
          <div className="link-column">
            <a href="#">About us</a>
            <a href="#">Careers</a>
            <a href="#">Employer home</a>
            <a href="#">Sitemap</a>
            <a href="#">Credits</a>
          </div>
          <div className="link-column">
            <a href="#">Help center</a>
            <a href="#">Summons/Notices</a>
            <a href="#">Grievances</a>
            <a href="#">Report issue</a>
          </div>
          <div className="link-column">
            <a href="#">Privacy policy</a>
            <a href="#">Terms & conditions</a>
            <a href="#">Fraud alert</a>
            <a href="#">Trust & safety</a>
          </div>
        </div>

        {/* Right Section: App Download */}
        
      </div>
    </footer>
  );
};

export default Footer;
