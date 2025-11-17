import React from 'react';
import '../styles/Footer.css'; // We'll create this file next

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <p>&copy; {new Date().getFullYear()} AwesomeTech. All Rights Reserved.</p>
                <div className="footer-links">
                    <a href="#">Privacy Policy </a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;