import React from 'react';
import './CustomAgents.css'; // Assuming you have a CSS file for styling

const CustomAgents: React.FC = () => {
    return (
        <div className="custom-agents-container">
            <h2 className="section-title">Custom AI Agents</h2>
            <div className="agents-network">
                {/* Animation for AI agents */}
                <div className="agent" id="sales-agent">Sales Agent</div>
                <div className="agent" id="marketing-agent">Marketing Agent</div>
                <div className="agent" id="support-agent">Support Agent</div>
            </div>
            <div className="data-flow">
                {/* Animated data flow representation */}
                <div className="data-packet" id="packet-1"></div>
                <div className="data-packet" id="packet-2"></div>
                <div className="data-packet" id="packet-3"></div>
            </div>
            <p className="description">
                Our Custom AI Agents work seamlessly across departments, exchanging data and insights to enhance productivity and collaboration.
            </p>
        </div>
    );
};

export default CustomAgents;