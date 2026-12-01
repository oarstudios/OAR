import React from "react";
import "./Footer.css";
import copy from "../../../Images/copy (1).png";

const Footer = () => {

  const handleCopyEmail = () => {
    const email = "oaritstudios@gmail.com";
    navigator.clipboard
      .writeText(email)
      .then(() => {
        alert("Email copied to clipboard!");
      })
      .catch(() => {
        alert("Failed to copy email.");
      });
  };


  return (
    <footer className="footer-container">
      <div className="footer-left">
        <h2>Get your Project Estimate for free</h2>
      </div>
      <div className="footer-right">
        <div className="footer-right-header">
          <h3>CONTACT US</h3>
          <div className="copy-email-container" onClick={handleCopyEmail}>
            <span className="copy-email">COPY EMAIL</span>
            <img src={copy} className="copyEmailIMG" alt="Copy icon" />
          </div>
        </div>
        <p className="email">
          <a href="mailto:oaritstudios@gmail.com">oaritstudios@gmail.com</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
