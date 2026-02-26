import React from 'react';

const Emergency = () => {
    const contacts = [
        {
            id: 1,
            name: 'Ambulance (Medical Emergency)',
            number: '108',
            icon: '🚑',
            desc: 'Call for immediate medical assistance and emergency transport to the nearest hospital.'
        },
        {
            id: 2,
            name: 'Agriculture Officer (Kisan Call Center)',
            number: '1800-180-1551',
            icon: '👨‍🌾',
            desc: 'Contact for expert advice on crop diseases, weather updates, and farming practices.'
        },
        {
            id: 3,
            name: 'Local Helpline (Police/Rescue)',
            number: '112',
            icon: '🚓',
            desc: 'National emergency number for police, fire, or rescue operations.'
        }
    ];

    return (
        <div className="emergency-container">
            <div className="page-header">
                <h2 style={{ color: '#d32f2f' }}>Emergency Contacts</h2>
                <p>Quick access to essential services when you need them</p>
            </div>

            <div className="cards-grid">
                {contacts.map((contact) => (
                    <div key={contact.id} className="card emergency-card" style={{ borderTop: 'none', borderLeft: '4px solid #d32f2f' }}>
                        <div className="emergency-icon">{contact.icon}</div>
                        <h3 style={{ color: '#d32f2f' }}>{contact.name}</h3>
                        <p style={{ marginBottom: '1rem', minHeight: '60px' }}>{contact.desc}</p>

                        <div className="emergency-number">{contact.number}</div>

                        <button className="call-btn" onClick={() => window.location.href = `tel:${contact.number}`}>
                            📞 Tap to Call
                        </button>
                    </div>
                ))}
            </div>

            <div className="result-card" style={{ marginTop: '3rem', borderTop: '4px solid #ff9800', backgroundColor: '#fff8e1' }}>
                <h3 style={{ color: '#e65100', marginBottom: '1rem' }}>⚠️ Important Notice</h3>
                <p>Keep these numbers handy. In case of poor network connectivity, try sending an SMS to these numbers if a call doesn't connect.</p>
            </div>
        </div>
    );
};

export default Emergency;
