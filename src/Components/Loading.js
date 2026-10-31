import { useEffect, useState } from 'react';

export default function Loading({ message = 'Loading...', Mode = 'dark' }) {
    return (
        <section
            className={`portfolio-loading ${Mode}`}
            role="status"
            aria-live="polite"
            aria-busy="true"
        >
            <div className="loading-certificate-mark" aria-hidden="true">
                <span>&lt;/&gt;</span>
            </div>
            <p className="loading-eyebrow">MAHEBOOB PASHA · PORTFOLIO</p>
            <h2>{message}</h2>
            <div className="loading-progress" aria-hidden="true">
                <span />
            </div>
            <span className="loading-caption">Preparing your page</span>
        </section>
    );
}

export function PageLoader({ children, message, Mode = 'dark' }) {
    const [delayComplete, setDelayComplete] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => setDelayComplete(true), 3000);
        return () => window.clearTimeout(timer);
    }, []);

    return (
        <>
            <div hidden={!delayComplete} aria-hidden={!delayComplete}>
                {children}
            </div>
            {!delayComplete && <Loading message={message} Mode={Mode} />}
        </>
    );
}