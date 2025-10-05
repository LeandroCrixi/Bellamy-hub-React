import React from 'react';
import { Link } from 'react-router-dom';

const FooterLinks = ({ topics }) => (
    <div className="footer-content">
        <div>
            <h3 className="adonis-web">Katie Bellamy LLC</h3>
            <div className="social-media">
                <a href="mailto:contact@katie-bellamy.com" target="_blank" rel="noopener noreferrer">
                    <img src="/icons/email_icon.png" alt="Email Icon" />
                </a>
                <a href="https://www.facebook.com/katiebellamytherapy" target="_blank" rel="noopener noreferrer">
                    <img src="/icons/facebook_icon.png" alt="Facebook Icon" />
                </a>
                <a href="https://www.instagram.com/katiebellamytherapy/#" target="_blank" rel="noopener noreferrer">
                    <img src="/icons/ig_icon.png" alt="Instagram Icon" />
                </a>
            </div>
        </div>
        <div className="divLinks">
            <div className="quick-links">
                <p>Quick Links</p>
                <div className="LinkDiv">
                    <Link to="/aboutUs">About Us</Link>
                    <Link to="/submit">Submit a Resource</Link>
                    <Link to="/contactUs">Contact Us</Link>
                </div>
            </div>
            <div className="quick-links">
                <p>Topics</p>
                <div className="LinkDiv">
                    {topics.map((topic) => (
                        <Link key={topic.id} to={topic.learnMore || `/topics/${topic.slug || topic.title.replace(/\s+/g, '_').toLowerCase()}`}>{topic.title}</Link>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

export default FooterLinks;
