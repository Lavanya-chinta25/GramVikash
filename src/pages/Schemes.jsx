import React from 'react';

const Schemes = () => {
    const schemes = [
        {
            id: 1,
            title: 'PM Kisan Samman Nidhi',
            description: 'Income support to all landholding farmer families in the country to supplement their financial needs.',
            eligibility: 'All landholding farmers families, subject to certain exclusion criteria related to higher income status.',
            benefits: ['₹6,000 per year', 'Paid in 3 equal installments', 'Direct benefit transfer to bank account']
        },
        {
            id: 2,
            title: 'Pradhan Mantri Fasal Bima Yojana (Crop Insurance)',
            description: 'An insurance service for farmers for their yields to provide financial support in the event of failure of any of the notified crop as a result of natural calamities, pests & diseases.',
            eligibility: 'All farmers growing notified crops in a notified area during the season who have insurable interest in the crop.',
            benefits: ['Comprehensive risk insurance', 'Uniform lower premium', 'Post-harvest losses coverage']
        },
        {
            id: 3,
            title: 'Soil Health Card Scheme',
            description: 'A scheme to promote soil test based nutrient management and evaluate soil health periodically.',
            eligibility: 'All farmers across the country are eligible to get their soil tested and receive the card.',
            benefits: ['Information on soil nutrient status', 'Advisory on appropriate dosage of fertilizers', 'Improved soil health and crop productivity']
        }
    ];

    return (
        <div className="schemes-container">
            <div className="page-header">
                <h2>Government Schemes</h2>
                <p>Explore financial aid and benefits programs for farmers</p>
            </div>

            <div className="cards-grid">
                {schemes.map((scheme) => (
                    <div key={scheme.id} className="card scheme-card">
                        <span className="badge">Active</span>
                        <h3>{scheme.title}</h3>
                        <p style={{ marginBottom: '1.5rem' }}>{scheme.description}</p>

                        <div style={{ padding: '0.8rem 0', borderTop: '1px solid #eee' }}>
                            <strong>Eligibility:</strong>
                            <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{scheme.eligibility}</p>
                        </div>

                        <div className="benefits">
                            <h4>Key Benefits:</h4>
                            <ul>
                                {scheme.benefits.map((benefit, index) => (
                                    <li key={index}>{benefit}</li>
                                ))}
                            </ul>
                        </div>

                        <button className="btn btn-primary" style={{ marginTop: 'auto', paddingTop: '0.8rem', paddingBottom: '0.8rem' }}>
                            Apply Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Schemes;
