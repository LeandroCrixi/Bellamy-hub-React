import React, { useRef } from 'react';
import styles from './ContactUs.module.css';

const ContactUs = () => {
    const confirmationRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (confirmationRef.current) {
            confirmationRef.current.style.display = 'block';
        }
        e.target.reset();
        window.scrollTo(0, document.body.scrollHeight);
    };

    return (
        <div className={styles['contact-us']}>
            <div>
                <img src="/assets/Contact_page_image.webp" alt="Contact" />
            </div>
            <div className={styles.form}>
                <h2 className="adonis-web h2-text">Get in touch.</h2>
                <p className="highlight-font">To reach out with an inquiry, please fill out the form below and we’ll get back to you ASAP</p>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="first-name">First Name</label>
                    <input type="text" id="first-name" name="first_name" required />

                    <label htmlFor="last-name">Last Name</label>
                    <input type="text" id="last-name" name="last_name" required />

                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" required />

                    <label htmlFor="phone">Phone Number (with country code)</label>
                    <input type="tel" id="phone" name="phone" required placeholder="+1 312 555 1234" />

                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows={5} required />

                    <button className="button section-button" type="submit">Submit</button>

                    <div ref={confirmationRef} id="confirmation-message" className={styles.confirmation}>
                        Thank you for your submission! We’ll get back to you soon.
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ContactUs;
