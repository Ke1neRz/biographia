import React from 'react';

const Footer = () => {
    return (
        <footer id="footer" className="bg-dark text-white text-center py-4">
            <div className="container">
                <h5>Связаться со мной</h5>
                <p>Email: ke1ner.geiner@gmail.com | Telegram: @KE1NERz</p>
                <div className="social-links">
                    <a href="https://github.com/Ke1neRz" className="text-white" target="_blank" rel="noopener noreferrer">GitHub</a>
                </div>
                <p className="mt-3">&copy; 2025 Александр Бовтрюк.</p>
            </div>
        </footer>
    );
};

export default Footer;