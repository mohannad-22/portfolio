import React from 'react';
import './Footer.css'; // Assuming you have a CSS file for styling

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>Copyright © 2025 | SmartSphere Automation & AI™</p>
                <div className="footer-links">
                    <a href="/terms-and-conditions">Terms & Conditions</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;