import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Portfolio.css'; // We'll create this next

// --- Our Dummy Project Data ---
// Later, this array will be fetched from your MongoDB database!
const projectsData = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        category: 'Web App',
        image: 'https://via.placeholder.com/400x300.png?text=E-Commerce+Site',
        description: 'A full-stack e-commerce solution with payment integration.',
    },
    {
        id: 2,
        title: 'Fitness Tracker App',
        category: 'Mobile App',
        image: 'https://via.placeholder.com/400x300.png?text=Fitness+App',
        description: 'A native mobile app for tracking workouts and nutrition.',
    },
    {
        id: 3,
        title: 'SaaS Dashboard',
        category: 'Web App',
        image: 'https://via.placeholder.com/400x300.png?text=SaaS+Dashboard',
        description: 'A complex data visualization dashboard for a SaaS product.',
    },
    {
        id: 4,
        title: 'Company Landing Page',
        category: 'UI/UX',
        image: 'https://via.placeholder.com/400x300.png?text=Landing+Page',
        description: 'A modern, responsive landing page with a focus on design.',
    },
    {
        id: 5,
        title: 'AI Chatbot',
        category: 'Web App',
        image: 'https://via.placeholder.com/400x300.png?text=AI+Chatbot',
        description: 'A machine learning-powered chatbot integration.',
    },
    {
        id: 6,
        title: 'Social Media App',
        category: 'Mobile App',
        image: 'https://via.placeholder.com/400x300.png?text=Social+App',
        description: 'A cross-platform social media application.',
    },
];

const filterCategories = ['All', 'Web App', 'Mobile App', 'UI/UX'];

function Portfolio() {
    // --- State Management ---
    // `activeFilter` stores the *string* of the currently selected category
    const [activeFilter, setActiveFilter] = useState('All');

    // `filteredProjects` stores the *array* of projects to display
    const [filteredProjects, setFilteredProjects] = useState(projectsData);

    // --- Filter Function ---
    const handleFilterClick = (category) => {
        setActiveFilter(category); // Set the active button style

        if (category === 'All') {
            setFilteredProjects(projectsData); // Show all projects
        } else {
            // Create a new array of projects that match the category
            const newFilteredProjects = projectsData.filter(
                (project) => project.category === category
            );
            setFilteredProjects(newFilteredProjects); // Show the filtered projects
        }
    };

    return (
        <section className="portfolio-section section-container">

            {/* --- Page Header --- */}
            <motion.div
                className="portfolio-header"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2>Our Work</h2>
                <p>
                    A selection of our best projects. See how we turn ideas into
                    digital reality.
                </p>
            </motion.div>

            {/* --- Filter Buttons --- */}
            <motion.div
                className="filter-buttons"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                {filterCategories.map((category) => (
                    <button
                        key={category}
                        onClick={() => handleFilterClick(category)}
                        // Add the 'active' class if the button's category matches the activeFilter state
                        className={activeFilter === category ? 'active' : ''}
                    >
                        {category}
                    </button>
                ))}
            </motion.div>

            {/* --- Animated Project Grid --- */}
            <motion.div
                className="portfolio-grid"
                layout // This is the "magic" prop that animates layout changes!
            >
                <AnimatePresence>
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            className="project-card"
                            layout // This makes sure the item animates its position
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }} // Fades out when removed
                            transition={{ duration: 0.4 }}
                        >
                            <img src={project.image} alt={project.title} />
                            <div className="card-overlay">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <a href="#" className="case-study-button">View Case Study</a>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </section>
    );
}

export default Portfolio;