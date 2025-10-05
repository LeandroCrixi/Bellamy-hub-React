import React from 'react';
import styles from './Submit.module.css';

const Submit = () => (
    <div className={styles.submit}>
        <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSdYPP6TVeBq3eQ-vF0mcRjS1NLHLR8ryRKKGnVK5AVJOjO5ew/viewform?embedded=true"
            width="640"
            height="2400"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            title="Submit Resource"
            style={{ width: '100%', maxWidth: 640, border: 'none' }}
        >
            Loading…
        </iframe>
    </div>
);

export default Submit;
