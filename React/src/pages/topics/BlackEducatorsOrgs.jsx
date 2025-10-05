import React from 'react';
import styles from './TopicPage.module.css';
import { useTopicResources } from '../../hooks/useTopics';

const BlackEducatorsOrgs = () => {
    const { resources, loading } = useTopicResources('Black Educators & Orgs to Know');
    return (
        <div className={styles['main-content']}>
            {loading ? (
                <p>Loading resources...</p>
            ) : resources.length === 0 ? (
                <p>No resources available yet.</p>
            ) : (
                resources.map((data, idx) => {
                    const res = data.resource_media;
                    return (
                        <a
                            key={idx}
                            className={styles['topic-resource']}
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <img id="icon" src={res.media_type?.media_icon} alt={res.media_type?.alt || res.resource} />
                            <h3>{res.resource}</h3>
                            <p>{res.textContent}</p>
                        </a>
                    );
                })
            )}
        </div>
    );
};

export default BlackEducatorsOrgs;
