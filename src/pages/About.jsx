import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css'; // We'll create this next

// --- Icons ---
// Values Icons
import { FaLightbulb, FaShieldAlt, FaUsers } from 'react-icons/fa';
// Tech Stack Icons
import {
    FaReact,
    FaNodeJs,
    FaAws,
    FaDocker,
    FaPython,
    FaGitAlt,
} from 'react-icons/fa';
import { SiMongodb, SiJavascript } from 'react-icons/si';

// --- Animation Variants ---

// This variant fades in and slides up
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
        },
    },
};

// This variant is for containers, to stagger the animation of their children
const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2, // Each child will animate 0.2s after the previous one
        },
    },
};

function About() {
    return (
        // We use .about-section instead of .section-container to customize padding
        <div className="about-section">

            {/* === 1. OUR MISSION SECTION === */}
            {/* This is our animation trigger. 
        - `initial="hidden"`: Starts in the hidden state.
        - `whileInView="visible"`: Animates to the 'visible' state when it enters the screen.
        - `viewport={{ once: true }}`: Only animates once.
      */}
            <motion.section
                className="about-header"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
            >
                <h1 className="about-title">Our Philosophy</h1>
                <p className="about-subtitle">
                    We believe that technology should be a tool for empowerment. Our
                    mission is to build software that is not just functional, but
                    elegant, intuitive, and built to last. We are architects of digital
                    solutions, driven by a passion for clean code and impactful design.
                </p>
            </motion.section>

            {/* === 2. OUR VALUES SECTION === */}
            <motion.section
                className="values-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer} // This container will stagger its children
            >
                <h2 className="section-heading">Our Core Values</h2>
                <div className="values-grid">
                    {/* Each card is a child and will be staggered */}
                    <motion.div className="value-card" variants={fadeInUp}>
                        <FaLightbulb className="value-icon" />
                        <h3>Innovation</h3>
                        <p>We constantly explore new technologies to deliver cutting-edge solutions.</p>
                    </motion.div>
                    <motion.div className="value-card" variants={fadeInUp}>
                        <FaShieldAlt className="value-icon" />
                        <h3>Quality</h3>
                        <p>Our commitment to excellence ensures robust, secure, and reliable software.</p>
                    </motion.div>
                    <motion.div className="value-card" variants={fadeInUp}>
                        <FaUsers className="value-icon" />
                        <h3>Collaboration</h3>
                        <p>We work closely with you, turning your vision into a shared success.</p>
                    </motion.div>
                </div>
            </motion.section>

            {/* === 3. OUR EXPERTISE SECTION === */}
            <motion.section
                className="tech-stack-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
            >
                <h2 className="section-heading">Our Expertise</h2>
                <div className="tech-stack-grid">
                    <motion.div variants={fadeInUp} className="tech-icon"><FaReact /><p>React</p></motion.div>
                    <motion.div variants={fadeInUp} className="tech-icon"><FaNodeJs /><p>Node.js</p></motion.div>
                    <motion.div variants={fadeInUp} className="tech-icon"><SiMongodb /><p>MongoDB</p></motion.div>
                    <motion.div variants={fadeInUp} className="tech-icon"><SiJavascript /><p>JavaScript</p></motion.div>
                    <motion.div variants={fadeInUp} className="tech-icon"><FaPython /><p>Python</p></motion.div>
                    <motion.div variants={fadeInUp} className="tech-icon"><FaAws /><p>AWS</p></motion.div>
                    <motion.div variants={fadeInUp} className="tech-icon"><FaDocker /><p>Docker</p></motion.div>
                    <motion.div variants={fadeInUp} className="tech-icon"><FaGitAlt /><p>Git</p></motion.div>
                </div>
            </motion.section>

            {/* === 4. OUR PROCESS SECTION === */}
            <motion.section
                className="process-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
            >
                <h2 className="section-heading">Our Process</h2>
                <div className="process-timeline">
                    {/* Item 1 */}
                    <div className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <h3>1. Discover & Define</h3>
                            <p>We start by understanding your goals, audience, and challenges.</p>
                        </div>
                    </div>
                    {/* Item 2 */}
                    <div className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <h3>2. Design & Prototype</h3>
                            <p>We create wireframes and high-fidelity designs for a seamless user experience.</p>
                        </div>
                    </div>
                    {/* Item 3 */}
                    <div className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <h3>3. Develop & Test</h3>
                            <p>Our engineers write clean, scalable code and perform rigorous testing.</p>
                        </div>
                    </div>
                    {/* Item 4 */}
                    <div className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                            <h3>4. Deploy & Iterate</h3>
                            <p>We launch your product and monitor its performance, ready to improve.</p>
                        </div>
                    </div>
                </div>
            </motion.section>

        </div>
    );
}

export default About;