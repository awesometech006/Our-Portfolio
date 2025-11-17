import React from 'react';
import { motion } from 'framer-motion'; // Import motion
import '../styles/Home.css'; // We'll create this file next

// Define the animation "variants"
// This tells Framer Motion how to animate
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1, // This makes each child animate one by one
            delayChildren: 0.3,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: 'spring', // A springy, natural-looking animation
            stiffness: 100,
        },
    },
};

function Home() {
    return (
        // We use the `motion.section` component from Framer Motion
        <motion.section
            className="hero-section section-container"
            variants={containerVariants} // Apply the container animation
            initial="hidden"     // Start as 'hidden'
            animate="visible"    // Animate to 'visible' on load
        >
            {/* Each of these `motion.` elements is an animated child.
        The `staggerChildren` in the parent will make them appear 
        one after the other.
      */}
            <motion.h2 variants={itemVariants} className="hero-subtitle">
                Welcome to AwesomeTech
            </motion.h2>

            <motion.h1 variants={itemVariants} className="hero-title">
                We Build
            </motion.h1>

            <motion.h1 variants={itemVariants} className="hero-title highlight">
                Future-Proof
            </motion.h1>

            <motion.h1 variants={itemVariants} className="hero-title">
                Software.
            </motion.h1>

            <motion.p variants={itemVariants} className="hero-description">
                We turn complex ideas into elegant, high-performance digital solutions
                that scale with your business.
            </motion.p>

            <motion.div variants={itemVariants}>
                <button className="cta-button">
                    See Our Work
                </button>
            </motion.div>

            {/* BONUS: A subtle "scroll down" animation */}
            <motion.div
                className="scroll-down-indicator"
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }} // Move up and down
                transition={{
                    delay: 2, // Start after the main animation
                    duration: 1.5,
                    repeat: Infinity // Loop forever
                }}
            >
                Scroll Down
                <span>&darr;</span>
            </motion.div>

        </motion.section>
    );
}

export default Home;