import React from 'react';
import './Robot.css'; // Assuming you have a CSS file for styling the robot

const Robot: React.FC = () => {
    return (
        <div className="robot-container">
            <div className="robot">
                <div className="robot-head">
                    <div className="eyes"></div>
                    <div className="mouth"></div>
                </div>
                <div className="robot-body"></div>
                <div className="robot-arms"></div>
                <div className="robot-legs"></div>
            </div>
            <div className="robot-introduction">
                <p>Hello! I'm your virtual assistant.</p>
                <p>Let me guide you through my portfolio.</p>
            </div>
        </div>
    );
};

export default Robot;