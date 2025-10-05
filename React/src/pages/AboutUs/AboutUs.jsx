import React from 'react';
import styles from './AboutUs.module.css';

const AboutUs = () => (
    <div className={styles['about-us']}>
        <section className={`${styles['who-we-are']} web-bg-img`}>
            <div>
                <h2 className="adonis-web h2-text">Who We Are</h2>
                <p className="highlight-font adonis-web">Bellamy & Associates is a holistic therapy, coaching, and energy healing practice and we believe healing is personal, but it’s also political, cultural, and collective.</p>
                <div className="abhaya">
                    <p>We’re committed to supporting people in healing not just their individual wounds, but also the impacts of systems, identities, and lived experiences that shape their stories.</p>
                    <p>We created this resource hub to support folks who are navigating their own growth while also reckoning with the world around them.</p>
                    <p>This space brings together resources on mental health, intersectionality, disability justice, body liberation, and more. It's a reflection of how we work - with compassion, nuance, and deep respect for each person's lived experience.</p>
                    <p>Our team brings diverse lived experiences and clinical training to the work we do. We specialize in somatic therapy, dance/movement therapy, trauma healing, OCD support, couples work, and coaching for folks healing from trauma, anxiety, and depression and navigating identity, burnout, and life transitions.</p>
                    <p>If what you find here resonates, we’d love to support you more directly through our therapy, coaching, or energy healing offerings. You deserve care that honors the whole of who you are. If you’d like to learn more about working with us, you can learn more about us here or book a complimentary consultation call.</p>
                    <p>Take what you need, share what resonates. <br /> We’re glad to be a part of your path.</p>
                </div>
            </div>
            <div className={styles['img-btn-section']}>
                <div className={styles['about-us-img']}>
                    <img src="/assets/About_Page_Image.webp" alt="About Us" />
                </div>
                <a id="submit-resource" className="button section-button" href="https://www.katie-bellamy.com/" target="_blank" rel="noopener noreferrer">Learn More</a>
            </div>
        </section>
    </div>
);

export default AboutUs;
