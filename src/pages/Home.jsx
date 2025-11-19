import React from 'react';
import { motion } from 'framer-motion'; // Import motion
import { Link } from 'react-router-dom'; // We need Link for buttons
import {
    FaCode,
    FaMobileAlt,
    FaPalette,
    FaQuoteLeft,
    FaStar,
    FaArrowRight,
} from 'react-icons/fa'; // Import icons
import '../styles/Home.css'; // Uses the existing Home.css
import Marketing from '../assets/Marketing.png'; // Import Marketing image
import EcoBite from '../assets/ecobite.png'; // Import Marketing image
import Aflu from '../assets/aflu.png'; // Import Marketing image
import HelmetCleaner from '../assets/helmetCleaner.png'; // Import Marketing image

// --- Hero Animation Variants (Your existing code) ---
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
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
            type: 'spring',
            stiffness: 100,
        },
    },
};

// --- NEW: Animation Variants for Scroll-Triggered Sections ---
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

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.2,
        },
    },
};

function Home() {
    return (
        // We use a Fragment <>...</> to wrap all the sections
        <>
            {/* --- SECTION 1: HERO (Your Existing Code - UNCHANGED) --- */}
            <motion.section
                className="hero-section section-container"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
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
                    <Link to="/portfolio" className="cta-button">
                        See Our Work
                    </Link>
                </motion.div>
                {/* <motion.div
                    className="scroll-down-indicator"
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: 1, y: [0, 10, 0] }}
                    transition={{
                        delay: 2,
                        duration: 1.5,
                        repeat: Infinity,
                    }}
                >
                    Scroll Down
                    <span>&darr;</span>
                </motion.div> */}
            </motion.section>

            {/* === NEW SECTIONS START HERE === */}

            {/* --- SECTION 2: FEATURED PROJECTS (UPDATED WITH YOUR DATA) --- */}
            <motion.section
                className="home-projects-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer}
            >
                <motion.h2 variants={fadeInUp} className="section-heading">
                    Projects We're Proud Of
                </motion.h2>
                <motion.p variants={fadeInUp} className="section-subheading">
                    A glimpse into the solutions we've delivered for our clients.
                </motion.p>

                <div className="home-projects-grid">
                    {/* Project 1: Clinton (MERN) */}
                    <motion.div variants={fadeInUp} className="home-project-card">
                        <img
                            src={Marketing}
                            alt="Marketing Platform"
                        />
                        <div className="home-project-content">
                            <h3>Marketing Platform (MERN)</h3>
                            <p>
                                A showcasing website with high-impact UI interactions for
                                Clinton Saravanan.
                            </p>
                            <Link to="/portfolio" className="project-link">
                                View Case Study <FaArrowRight />
                            </Link>
                        </div>
                    </motion.div>
                    {/* Project 2: Lohith (MERN) */}
                    <motion.div variants={fadeInUp} className="home-project-card">
                        <img
                            src={HelmetCleaner}
                            alt="Helmet Cleaner Website"
                        />
                        <div className="home-project-content">
                            <h3>Helmet Cleaner Website (MERN)</h3>
                            <p>
                                A full-stack MERN website built for Lohith's helmet cleaning
                                service.
                            </p>
                            <a
                                href="https://www.hygrow.in/"
                                className="project-link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Case Study <FaArrowRight />
                            </a>
                        </div>
                    </motion.div>
                    {/* Project 3: Clinton (Shopify) */}
                    <motion.div variants={fadeInUp} className="home-project-card">
                        <img
                            src={EcoBite}
                            alt="EcoBite Straws"
                        />
                        <div className="home-project-content">
                            <h3>EcoBite Straws (Shopify)</h3>
                            <p>
                                An e-commerce website for eco-friendly straws, built on the
                                Shopify platform.
                            </p>
                            <a
                                href="https://ecobiteshop.in/"
                                className="project-link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Case Study <FaArrowRight />
                            </a>
                        </div>
                    </motion.div>
                    {/* Project 4: Lohith (Shopify) */}
                    <motion.div variants={fadeInUp} className="home-project-card">
                        <img
                            src={Aflu}
                            alt="Bag Store"
                        />
                        <div className="home-project-content">
                            <h3>E-Commerce Bag Store (Shopify)</h3>
                            <p>
                                A Shopify-powered e-commerce store for Lohit's bag business.
                            </p>
                            <a
                                href="https://aflu.in/"
                                className="project-link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Case Study <FaArrowRight />
                            </a>

                        </div>
                    </motion.div>
                </div>
                <motion.div variants={fadeInUp} className="home-section-button">
                    <Link to="/portfolio" className="cta-button">
                        View All Projects
                    </Link>
                </motion.div>
            </motion.section>

            {/* --- SECTION 3: CORE SERVICES (Mini-Services Page) --- */}
            <motion.section
                className="home-services-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer}
            >
                <motion.h2 variants={fadeInUp} className="section-heading">
                    What We Do Best
                </motion.h2>

                <div className="home-services-grid">
                    {/* Service 1 */}
                    <motion.div variants={fadeInUp} className="home-service-card">
                        <FaCode className="home-service-icon" />
                        <h3>Web Development</h3>
                        <p>
                            High-performance, scalable web applications built with modern
                            technology.
                        </p>
                    </motion.div>
                    {/* Service 2 */}
                    <motion.div variants={fadeInUp} className="home-service-card">
                        <FaMobileAlt className="home-service-icon" />
                        <h3>Mobile Development</h3>
                        <p>
                            Beautiful, responsive native and cross-platform mobile apps for
                            iOS & Android.
                        </p>
                    </motion.div>
                    {/* Service 3 */}
                    <motion.div variants={fadeInUp} className="home-service-card">
                        <FaPalette className="home-service-icon" />
                        <h3>UI/UX Design</h3>
                        <p>
                            Human-centered design that is intuitive, functional, and
                            visually stunning.
                        </p>
                    </motion.div>
                </div>
            </motion.section>

            {/* --- SECTION 4: TESTIMONIALS (Reviews) --- */}
            <motion.section
                className="home-testimonials-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={staggerContainer}
            >
                <motion.h2 variants={fadeInUp} className="section-heading">
                    What Our Clients Say
                </motion.h2>
                <div className="home-testimonials-grid">
                    {/* Testimonial 1 */}
                    <motion.div variants={fadeInUp} className="home-testimonial-card">
                        <FaQuoteLeft className="quote-icon" />
                        <p className="quote-text">
                            "AwesomeTech transformed our vision into a product that exceeded
                            our expectations. Their process is seamless, and the quality is
                            top-notch."
                        </p>
                        <div className="quote-author">
                            <h4>- Clinton Saravanan</h4>
                            <p>CEO, Lead Marketor</p>
                            <div className="stars">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </div>
                        </div>
                    </motion.div>
                    {/* Testimonial 2 */}
                    <motion.div variants={fadeInUp} className="home-testimonial-card">
                        <FaQuoteLeft className="quote-icon" />
                        <p className="quote-text">
                            "The professionalism and technical expertise are unmatched. They
                            delivered on time and on budget, which is a rare find."
                        </p>
                        <div className="quote-author">
                            <h4>- Lohith</h4>
                            <p>Founder, Aflu.</p>
                            <div >
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </div>
                        </div>
                    </motion.div>
                </div >
            </motion.section >

            {/* --- SECTION 5: FINAL CALL TO ACTION (CTA) --- */}
            < motion.section
                className="home-cta-section"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }
                }
                variants={fadeInUp}
            >
                <h2 className="cta-title">Ready to build your next idea?</h2>
                <p className="cta-subtitle">
                    Let's talk about your project. We're here to help you succeed.
                </p>
                <Link to="/contact" className="cta-button">
                    Get in Touch
                </Link>
            </motion.section >
        </>
    );
}

export default Home;