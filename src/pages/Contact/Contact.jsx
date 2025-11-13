import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser'; 
import './Contact.css';

// Custom Modal Component (Success/Error Popup)
const SubmissionModal = ({ message, onClose }) => {
    // Determine if it's a success or error message based on the leading emoji
    const isSuccess = message.startsWith('✅');
    
    return (
        <div className="modal-overlay">
            <div className={`modal-content ${isSuccess ? 'modal-success' : 'modal-error'}`}>
                <h3>{isSuccess ? 'Form Submitted Successfully!' : 'Submission Failed'}</h3>
                <p>{message.substring(2).trim()}</p>
                <button onClick={onClose} className="btn modal-ok-btn">
                    OK
                </button>
            </div>
        </div>
    );
};

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        mobileNumber: '',
        email: '',
        message: ''
    });

    // States for Loader and Modal
    const [isSending, setIsSending] = useState(false); // Controls the Loader/Sending state
    const [modalMessage, setModalMessage] = useState(''); // Holds the message for the Modal
    
    const form = useRef();

    // --- YOUR ACTUAL IDs ---
    const SERVICE_ID = "service_mrmjqz8"; 
    const TEMPLATE_ID = "template_vllh6ej";
    const PUBLIC_KEY = "ywcF2ttBw7kG6weCq"; 
    // -------------------------

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleReset = () => {
        setFormData({
            fullName: '',
            mobileNumber: '',
            email: '',
            message: ''
        });
    };

    const closeModal = () => {
        setModalMessage(''); // Hide the modal
    };


    // Handle form submission with Loader and Modal logic
    const handleSubmit = async (e) => {
        e.preventDefault();

        // 🚨 FIX: Redundant check removed. Ab form submit hoga.

        setIsSending(true); // 🚨 Loader On: Start showing the 'Sending...' message and spinner
        setModalMessage(''); // Clear any previous modal message

        try {
            // EmailJS API Call
            await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY);
            
            // Success Logic
            setModalMessage("✅ Message sent successfully! I will get back to you soon.");
            handleReset(); // Reset form fields

        } catch (error) {
            // Error Logic
            console.error('EmailJS Error:', error);
            setModalMessage("❌ Failed to send message. Please try again later.");

        } finally {
            setIsSending(false); // 🚨 Loader Off
        }
    };

    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">
                
                <div className="section-header">
                    <h2>Get In Touch</h2>
                    <p className="section-subtitle">Have a project or just want to chat? Send me a message!</p>
                </div>
                
                {/* Contact Form */}
                <form ref={form} className="contact-form" onSubmit={handleSubmit}>
                    
                    <div className="form-group-half">
                        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" required />
                        <input type="tel" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} placeholder="Mobile Number" required />
                    </div>
                    <div className="form-group-full">
                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" required />
                    </div>
                    <div className="form-group-full">
                        <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message / Project Description" rows="6" required ></textarea>
                    </div>

                    <div className="form-actions">
                        {/* Send button disabled while sending */}
                        <button type="submit" className="btn send-btn" disabled={isSending}>
                            {isSending ? 'Sending...' : 'Send Message'}
                        </button>
                        <button type="button" onClick={handleReset} className="btn reset-btn" disabled={isSending}>
                            Reset
                        </button>
                    </div>
                </form>
            </div>
            
            {/* 🚨 LOADER POPUP (Spinner during sending) */}
            {isSending && (
                <div className="loader-overlay">
                    <div className="loader"></div>
                    <p className="loader-text">Sending message...</p>
                </div>
            )}

            {/* 🚨 SUCCESS/ERROR MODAL POPUP (Final message and OK button) */}
            {modalMessage && (
                <SubmissionModal 
                    message={modalMessage} 
                    onClose={closeModal} 
                />
            )}
        </section>
    );
};

export default Contact;