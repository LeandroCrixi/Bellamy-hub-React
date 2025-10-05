import React from 'react';
import styles from './TopicPage.module.css';

const resources = [];

const CouplesRelationship = () => (
    <div className={styles['main-content']}>
        {resources.length === 0 ? (
            <p>No resources available yet.</p>
        ) : (
            resources.map((res, idx) => (
                <a
                    key={idx}
                    className={styles['topic-resource']}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <img id="icon" src={res.icon} alt={res.alt} />
                    <h3>{res.title}</h3>
                    <p>{res.text}</p>
                </a>
            ))
        )}
    </div>
);

export default CouplesRelationship;
