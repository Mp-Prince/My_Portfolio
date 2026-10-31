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
            <span className="loading-caption">Preparing your certificates</span>
        </section>
    );
}