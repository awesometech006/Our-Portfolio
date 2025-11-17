import React from 'react';
import ServiceCard from '../components/ServiceCard'; // Import our new component
import '../styles/Services.css'; // We'll create this file next
import { FaCode, FaMobileAlt, FaPalette, FaCloud } from 'react-icons/fa'; // Import icons

// We can define our services here as an array of objects
const servicesData = [
    {
        icon: <FaCode />,
        title: 'Web Development',
        description: 'We build high-performance, scalable web applications from the ground up using modern tech like React, Node.js, and Python.'
    },
    {
        icon: <FaMobileAlt />,
        title: 'Mobile App Development',
        description: 'From iOS to Android, we create beautiful, responsive mobile apps that provide a seamless user experience on any device.'
    },
    {
        icon: <FaPalette />,
        title: 'UI/UX Design',
        description: 'Our design team focuses on human-centered design, creating intuitive interfaces that are both functional and visually stunning.'
    },
    {
        icon: <FaCloud />,
        title: 'Cloud & DevOps',
        description: 'We help you deploy, scale, and manage your applications efficiently using AWS, Google Cloud, and containerization with Docker.'
    }
];

function Services() {
    return (
        <section className="services-section section-container">

            {/* --- Page Header --- */}
            <div className="services-header">
                <h2>What We Do</h2>
                <p>
                    We provide a complete range of services to bring your project from
                    concept to completion.
                </p>
            </div>

            {/* --- Services Grid --- */}
            <div className="services-grid">
                {/* We loop over our servicesData array and create a card for each one */}
                {servicesData.map((service, index) => (
                    <ServiceCard
                        key={index}
                        icon={service.icon}
                        title={service.title}
                        description={service.description}
                    />
                ))}
            </div>

        </section>
    );
}

export default Services;