import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const handleVoiceSupport = () => {
        alert("Voice Enabled");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-brand">
                Gramvikash
            </Link>
            <div className="nav-links">
                <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                    Home
                </Link>
                <Link to="/crop" className={`nav-link ${location.pathname === '/crop' ? 'active' : ''}`}>
                    Crop Disease
                </Link>
                <Link to="/schemes" className={`nav-link ${location.pathname === '/schemes' ? 'active' : ''}`}>
                    Govt Schemes
                </Link>
                <Link to="/emergency" className={`nav-link ${location.pathname === '/emergency' ? 'active' : ''}`}>
                    Emergency
                </Link>
            </div>
            <div className="nav-actions">
                <button className="btn btn-accent" onClick={handleVoiceSupport}>
                    🎤 Voice
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
