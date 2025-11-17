import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/Contact.css'; // We'll create this next
import { FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'; // Icons

// Animation variant for fading in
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

function Contact() {
    // --- State for Form Inputs ---
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    // --- State for Form Status ---
    const [status, setStatus] = useState(''); // e.g., "Sending...", "Message Sent!"

    // --- Handle Input Change ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // --- Handle Form Submit ---
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent default browser refresh
        setStatus('Sending...');

        // --- THIS IS WHERE WE'LL CONNECT THE BACKEND ---
        // For now, we'll just simulate a delay and log the data
        console.log('Form data submitted:', formData);

        setTimeout(() => {
            setStatus('Message Sent! We\'ll be in touch.');
            setFormData({ name: '', email: '', message: '' }); // Clear the form

            // Hide the success message after 5 seconds
            setTimeout(() => setStatus(''), 5000);
        }, 2000); // Simulate a 2-second network delay
        // ------------------------------------------------
    };

    return (
        <section className="contact-section section-container">
            <motion.div
                className="contact-header"
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
            >
                <h2>Get In Touch</h2>
                <p>
                    Have a project in mind or just want to say hello?
                    <br />
                    We'd love to hear from you.
                </p>
            </motion.div>

            <div className="contact-content-wrapper">
                {/* --- Left Side: Contact Info --- */}
                <motion.div
                    className="contact-info"
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    transition={{ delay: 0.2 }}
                >
                    <h3>Contact Information</h3>
                    <p>
                        Fill out the form, and our team will get back to you within 24 hours.
                    </p>
                    <div className="info-item">
                        <FaEnvelope />
                        <span>awesometech006@gmail.com</span>
                    </div>
                    <div className="info-item">
                        <FaMapMarkerAlt />
                        <span>Working Remotely, Worldwide</span>
                    </div>
                </motion.div>

                {/* --- Right Side: Contact Form --- */}
                <motion.form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    transition={{ delay: 0.4 }}
                >
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="6"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="cta-button">
                        {status ? status : 'Send Message'}
                    </button>

                    {/* A message area for success/error */}
                    {status && <p className="status-message">{status}</p>}
                </motion.form>
            </div>
        </section>
    );
}

export default Contact;