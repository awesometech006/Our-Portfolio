import React from 'react';
import '../styles/Services.css'; // We'll create this CSS file next

// This component receives 'icon', 'title', and 'description' as props
function ServiceCard({ icon, title, description }) {
    return (
        <div className="service-card">
            <div className="service-card-inner">

                {/* === Front of the Card === */}
                <div className="card-front">
                    <div className="card-icon">{icon}</div>
                    <h3 className="card-front-h1">{title}</h3>
                </div>

                {/* === Back of the Card === */}
                <div className="card-back">
                    <h3>{title}</h3>
                    <p>{description}</p>
                </div>

            </div>
        </div>
    );
}

export default ServiceCard;