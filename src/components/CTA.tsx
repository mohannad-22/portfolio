import React from 'react';

const CTA: React.FC = () => {
    const handleDownloadResume = () => {
        // Logic to download resume
    };

    const handleBookDemo = () => {
        // Logic to book a demo
    };

    return (
        <div className="cta-container">
            <button className="cta-button download" onClick={handleDownloadResume}>
                Download my resume
            </button>
            <button className="cta-button demo" onClick={handleBookDemo}>
                Book a demo
            </button>
        </div>
    );
};

export default CTA;