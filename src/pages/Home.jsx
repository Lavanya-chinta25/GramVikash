import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-container">
            <section className="hero">
                <h1>Gramvikash – AI Rural Assistant</h1>
                <p>Empowering rural farmers with artificial intelligence to protect crops, access government benefits, and stay safe.</p>
                <Link to="/crop" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '0.8rem 1.5rem' }}>
                    Get Started
                </Link>
            </section>

            <div className="page-header mt-2">
                <h2>Our Services</h2>
                <p>Everything you need for successful and safe farming</p>
            </div>

            <div className="cards-grid">
                <Link to="/crop" style={{ textDecoration: 'none' }}>
                    <div className="card">
                        <div className="card-icon">🌿</div>
                        <h3>Crop Disease Detection</h3>
                        <p>Take a photo of your sick crop and our AI will identify the disease and suggest remedies instantly.</p>
                    </div>
                </Link>

                <Link to="/schemes" style={{ textDecoration: 'none' }}>
                    <div className="card">
                        <div className="card-icon">📜</div>
                        <h3>Government Schemes</h3>
                        <p>Discover financial aid and benefits programs designed specifically for farmers and rural development.</p>
                    </div>
                </Link>

                <Link to="/emergency" style={{ textDecoration: 'none' }}>
                    <div className="card">
                        <div className="card-icon">🚑</div>
                        <h3>Emergency Contacts</h3>
                        <p>Quick access to essential services like ambulance, agriculture officers, and local helplines when you need them most.</p>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Home;
