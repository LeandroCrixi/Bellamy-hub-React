import React from 'react';
import styles from './Home.module.css';
import { useTopics } from '../../hooks/useTopics';

const Home = () => {
  const { topics } = useTopics();
  return (
    <>
      <section className={`${styles.welcome} web-bg-img`}>
        <div>
          <p id="intro-text" className="adonis-web highlight-font">A space to gather, share, and grow - for individual healing and collective liberation.</p>
        </div>
        <div className="abhaya text-color-4">
          <p>What began as a simple resource list for our holistic therapy, coaching, and energy healing practice has evolved into a growing, dynamic hub for learning, reflection, and connection.</p>
          <p>Here, you'll find curated tools, articles, and links that reflect our values: mental health access, body liberation, disability justice, queer inclusion, intersectionality, and collective care.</p>
          <p>We created this space not just to support our clients, but to contribute to broader conversations about wellness, equity, and healing.</p>
          <p>Special thanks to <span><a className="text-color-4" href="https://www.katie-bellamy.com/about-ashantis" target="_blank" rel="noopener noreferrer">Ashantis Jones</a></span>, whose vision, time, and expertise helped bring this project to life. Their contributions were foundational in shaping this as a space that honors both lived experience and professional insight.</p>
          <p>We hope you find something here that affirms, inspires, or supports you - and we invite you to return often, share widely, and be part of this evolving conversation.</p>
        </div>
        <a id="submit-resource" className="button section-button" href="/submit">Submit New Resource</a>
      </section>

      <section className={styles.resources}>
        {topics && topics.length > 0 ? (
          topics.sort((a, b) => a.title.localeCompare(b.title)).map((topic) => (
            <div className="resource-item resource-button" key={topic.id}>
              <a href={topic.learnMore || `/topics/${topic.slug || topic.title.replace(/\s+/g, '_').toLowerCase()}`}>
                <img id="circle" src={topic.image} alt={topic.alt || topic.title} />
                <h3>{topic.title}</h3>
                <span className="button">Learn More</span>
              </a>
            </div>
          ))
        ) : (
          <p>Loading topics...</p>
        )}
      </section>

      <div className="home-page-break"></div>
    </>
  );
};

export default Home;
