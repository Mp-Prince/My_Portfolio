import { useEffect, useState } from 'react';

export default function Loading({ message = 'Loading...', Mode = 'dark' }) {
    return (
        <section
            className={`portfolio-loading ${Mode}`}
            role="status"
            aria-live="polite"
            aria-busy="true"
        >
            <div className="loading-scene" aria-hidden="true">
                <div className="loading-board">
                    <span className="loading-board-top"><i /><i /><i /></span>
                    <span className="loading-component loading-component-header" />
                    <span className="loading-component loading-component-copy" />
                    <span className="loading-component loading-component-image" />
                    <span className="loading-component loading-component-button" />
                </div>
                <svg className="loading-cursor" viewBox="0 0 32 40" focusable="false">
                    <path d="M4 3v25l7-7 5 12 5-2-5-12h10L4 3z" />
                </svg>
            </div>
            <p className="loading-eyebrow">MAHEBOOB PASHA · PORTFOLIO</p>
            <h2>{message}</h2>
            <div className="loading-progress" aria-hidden="true">
                <span />
            </div>
            <span className="loading-caption">Arranging components</span>
        </section>
    );
}

export function PageLoader({ children, message, Mode = 'dark' }) {
    const [delayComplete, setDelayComplete] = useState(false);
    const [loadingVisible, setLoadingVisible] = useState(true);

    useEffect(() => {
        const timer = window.setTimeout(() => setDelayComplete(true), 3000);
        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!delayComplete) {
            return undefined;
        }

        const timer = window.setTimeout(() => setLoadingVisible(false), 450);
        return () => window.clearTimeout(timer);
    }, [delayComplete]);

    return (
        <div className="page-loader-shell">
            <div
                className={`page-transition-content${delayComplete ? ' is-visible' : ''}`}
                aria-hidden={!delayComplete}
            >
                {children}
            </div>
            {loadingVisible && (
                <div
                    className={`page-loading-overlay${delayComplete ? ' is-leaving' : ''}`}
                    aria-hidden={delayComplete}
                >
                    <Loading message={message} Mode={Mode} />
                </div>
            )}
        </div>
    );
}