import React, { useState } from 'react';

const Crop = () => {
    const [image, setImage] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const diseases = [
        { name: 'Late Blight', remedy: 'Apply fungicide (e.g., Mancozeb or Chlorothalonil) every 7-10 days. Remove and destroy infected plants.' },
        { name: 'Leaf Spot', remedy: 'Avoid overhead watering to keep leaves dry. Apply copper-based fungicides if severe.' },
        { name: 'Powdery Mildew', remedy: 'Spray sulfur or potassium bicarbonate mixed with water. Ensure good air circulation around plants.' },
        { name: 'Healthy Crop', remedy: 'Your crop looks great! Continue regular watering and nutrient management.' }
    ];

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Create a URL for the preview image
            const imageUrl = URL.createObjectURL(file);
            setImage(imageUrl);
            setResult(null); // Reset previous result

            // Simulate fake AI detection
            simulateDetection();
        }
    };

    const simulateDetection = () => {
        setLoading(true);

        // Fake progress timeout
        setTimeout(() => {
            // Select random disease and confidence score
            const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];

            // If healthy, higher confidence usually. If diseased, varied confidence.
            const isHealthy = randomDisease.name === 'Healthy Crop';
            const baseConfidence = isHealthy ? 85 : 65;
            const confidenceRange = isHealthy ? 14 : 33; // 85-99% for healthy, 65-98% for diseased

            const randomConfidence = Math.floor(baseConfidence + Math.random() * confidenceRange);

            setResult({
                ...randomDisease,
                confidence: randomConfidence
            });

            setLoading(false);
        }, 2000); // 2 second fake delay
    };

    const resetForm = () => {
        setImage(null);
        setResult(null);
    };

    return (
        <div className="crop-page">
            <div className="page-header">
                <h2>Crop Disease Detection</h2>
                <p>Upload a clear photo of the affected plant leaf for AI analysis</p>
            </div>

            {!image ? (
                <div className="upload-container" onClick={() => document.getElementById('cameraInput').click()}>
                    <div className="upload-icon">📸</div>
                    <h3>Click to Upload Photo</h3>
                    <p className="mt-2 text-center" style={{ color: '#777', fontSize: '0.9rem' }}>
                        Supports JPG, PNG formats
                    </p>
                    <input
                        type="file"
                        id="cameraInput"
                        className="file-input"
                        accept="image/*"
                        capture="environment" /* Suggests mobile to use camera directly */
                        onChange={handleImageUpload}
                    />
                </div>
            ) : (
                <div className="result-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                        <h3 style={{ margin: 0, color: '#333' }}>Analysis Details</h3>
                        <button onClick={resetForm} className="btn" style={{ padding: '0.3rem 0.8rem', fontSize: '0.9rem', backgroundColor: '#f0f0f0', border: '1px solid #ccc' }}>
                            Upload Another
                        </button>
                    </div>

                    <img src={image} alt="Crop Preview" className="preview-image" />

                    {loading ? (
                        <div style={{ padding: '2rem 0' }}>
                            <div
                                style={{
                                    display: 'inline-block',
                                    width: '30px',
                                    height: '30px',
                                    border: '3px solid var(--light-green)',
                                    borderRadius: '50%',
                                    borderTopColor: 'var(--primary-green)',
                                    animation: 'spin 1s ease-in-out infinite',
                                    marginBottom: '1rem'
                                }}
                            />
                            <style>{`
                @keyframes spin {
                  to { transform: rotate(360deg); }
                }
              `}</style>
                            <h3 style={{ color: 'var(--primary-green)' }}>AI is analyzing your crop...</h3>
                            <p style={{ color: '#666', fontSize: '0.9rem' }}>This usually takes a few seconds</p>
                        </div>
                    ) : result && (
                        <div className="result-details">
                            <div style={{
                                backgroundColor: result.name === 'Healthy Crop' ? 'var(--light-green)' : '#ffebee',
                                color: result.name === 'Healthy Crop' ? 'var(--dark-green)' : '#c62828',
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                display: 'inline-block',
                                fontWeight: 'bold',
                                marginBottom: '1.5rem',
                                border: `1px solid ${result.name === 'Healthy Crop' ? 'var(--medium-green)' : '#ef9a9a'}`
                            }}>
                                {result.name === 'Healthy Crop' ? '✅ Status: Healthy' : '⚠️ Disease Detected'}
                            </div>

                            <div className="result-list">
                                <div className="result-item">
                                    <span className="result-label">Diagnosis:</span>
                                    <span className="result-value" style={{
                                        color: result.name === 'Healthy Crop' ? 'var(--primary-green)' : '#d32f2f'
                                    }}>
                                        {result.name}
                                    </span>
                                </div>
                                <div className="result-item">
                                    <span className="result-label">AI Confidence:</span>
                                    <span className="result-value">{result.confidence}%</span>
                                </div>
                            </div>

                            <div className="remedy-box" style={{
                                borderLeftColor: result.name === 'Healthy Crop' ? 'var(--primary-green)' : '#d32f2f',
                                backgroundColor: result.name === 'Healthy Crop' ? 'var(--light-green)' : '#ffebee'
                            }}>
                                <h4 style={{ color: result.name === 'Healthy Crop' ? 'var(--dark-green)' : '#b71c1c' }}>
                                    {result.name === 'Healthy Crop' ? 'Recommendation' : 'Suggested Remedy'}
                                </h4>
                                <p style={{ color: '#333' }}>{result.remedy}</p>
                            </div>

                            {result.name !== 'Healthy Crop' && (
                                <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                                    <p style={{ fontSize: '0.8rem', color: '#666', fontStyle: 'italic' }}>
                                        * This is an AI-generated suggestion. For severe issues, consult the Agriculture Officer in the Emergency section.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Crop;
