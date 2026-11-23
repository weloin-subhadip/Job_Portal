import React from "react";




const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Information */}
        <div className="footer-about">
          <h2>
            JobPortal<span>.</span>
          </h2>

          <p>
            Find your dream job and build your future with the right
            opportunities. We connect talented people with great companies.
          </p>

          <div className="footer-social">
            <a href="#">Facebook</a>
            <a href="#">LinkedIn</a>
            <a href="#">Instagram</a>
          </div>
        </div>

        {/* Job Seekers */}
        <div className="footer-links">
          <h3>For Job Seekers</h3>
          <ul>
            <li>
              <a href="#">Browse Jobs</a>
            </li>
            <li>
              <a href="#">Browse Categories</a>
            </li>
            <li>
              <a href="#">Career Advice</a>
            </li>
            <li>
              <a href="#">My Applications</a>
            </li>
          </ul>
        </div>

        {/* Employers */}
        <div className="footer-links">
          <h3>For Employers</h3>
          <ul>
            <li>
              <a href="#">Post a Job</a>
            </li>
            <li>
              <a href="#">Browse Candidates</a>
            </li>
            <li>
              <a href="#">Pricing Plans</a>
            </li>
            <li>
              <a href="#">Employer Resources</a>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@jobportal.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: India</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© 2026 JobPortal. All rights reserved.</p>

        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
