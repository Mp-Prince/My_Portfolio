import { useEffect, useRef, useState } from 'react';
import Loading from '../../Components/Loading';

const certificateDataUrl = `${process.env.PUBLIC_URL}/certificates.json`;

function getCertificateImage(image) {
    return `${process.env.PUBLIC_URL}${image}`;
}

function CertificateCard({ certificate, onOpen }) {
    const handleKeyDown = (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onOpen(certificate, event.currentTarget);
        }
    };

    return (
        <article
            className="certificate-card"
            role="button"
            tabIndex={0}
            aria-labelledby={`${certificate.id}-title`}
            onClick={(event) => onOpen(certificate, event.currentTarget)}
            onKeyDown={handleKeyDown}
        >
            <img className="certificate-card-image" src={getCertificateImage(certificate.image)} alt={`Sample certificate for ${certificate.name}`} />
            <div className="certificate-card-body">
                <div className="certificate-card-meta">
                    <span className="certificate-specialization">{certificate.specialization}</span>
                    <span className="certificate-sample-tag">Sample</span>
                </div>
                <h2 id={`${certificate.id}-title`}>{certificate.name}</h2>
                <p className="certificate-issuer">{certificate.issuer}</p>
                <p className="certificate-description">{certificate.description}</p>

                <div className="certificate-ranking">
                    <span>RANKING</span>
                    <strong>{certificate.ranking}</strong>
                </div>

                <div className="certificate-learning">
                    <section>
                        <h3>What I did</h3>
                        <ul>{certificate.completed.map((item) => <li key={item}>{item}</li>)}</ul>
                    </section>
                    <section>
                        <h3>What I learned</h3>
                        <ul>{certificate.learned.map((item) => <li key={item}>{item}</li>)}</ul>
                    </section>
                </div>
                <p className="certificate-view-hint">Select to view certificate <span aria-hidden="true">&rarr;</span></p>
            </div>
        </article>
    );
}

function CertificatePreview({ certificate, closeButtonRef, onClose }) {
    return (
        <div className="certificate-preview-backdrop" onClick={onClose}>
            <section
                className="certificate-preview"
                role="dialog"
                aria-modal="true"
                aria-labelledby="certificate-preview-title"
                onClick={(event) => event.stopPropagation()}
            >
                <header className="certificate-preview-header">
                    <div>
                        <p className="eyebrow">CERTIFICATE PREVIEW</p>
                        <h2 id="certificate-preview-title">{certificate.name}</h2>
                    </div>
                    <button
                        ref={closeButtonRef}
                        className="certificate-preview-close"
                        type="button"
                        aria-label="Close certificate preview"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </header>
                <img
                    className="certificate-preview-image"
                    src={getCertificateImage(certificate.image)}
                    alt={`Large sample certificate for ${certificate.name}`}
                />
            </section>
        </div>
    );
}

export default function Certificate({ Mode = 'dark', text = 'light' }) {
    const [certificates, setCertificates] = useState([]);
    const [selectedCertificate, setSelectedCertificate] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const [reloadCount, setReloadCount] = useState(0);
    const closeButtonRef = useRef(null);
    const triggerRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadCertificates() {
            setLoading(true);
            setLoadError('');

            try {
                const response = await fetch(certificateDataUrl, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Certificate request failed: ${response.status}`);
                }

                const data = await response.json();
                if (!Array.isArray(data)) {
                    throw new Error('Certificate data must be an array.');
                }

                setCertificates(data);
            } catch (error) {
                if (error.name === 'AbortError') {
                    return;
                }

                console.error('Unable to load certificate data.', error);
                setLoadError('Certificates could not be loaded. Please try again.');
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadCertificates();
        return () => controller.abort();
    }, [reloadCount]);

    useEffect(() => {
        if (selectedCertificate) {
            closeButtonRef.current?.focus();
            const handleKeyDown = (event) => {
                if (event.key === 'Escape') {
                    setSelectedCertificate(null);
                }
            };

            window.addEventListener('keydown', handleKeyDown);
            return () => {
                window.removeEventListener('keydown', handleKeyDown);
                triggerRef.current?.focus();
            };
        }

        return undefined;
    }, [selectedCertificate]);

    const openCertificate = (certificate, trigger) => {
        triggerRef.current = trigger;
        setSelectedCertificate(certificate);
    };

    if (loading) {
        return (
            <main className={`certificate-page ${Mode} text-${text}`}>
                <Loading message="Loading certificates" Mode={Mode} />
            </main>
        );
    }

    return (
        <main className={`certificate-page ${Mode} text-${text}`}>
            <div className="container certificate-container">
                <header className="certificate-header">
                    <p className="eyebrow">MILESTONES & GROWTH</p>
                    <h1>Certificates</h1>
                    <p>A collection of learning milestones, hands-on work, and skills I’m building.</p>
                    <span className="certificate-count">{`${String(certificates.length).padStart(2, '0')} SAMPLE CERTIFICATES`}</span>
                </header>

                {loadError && (
                    <div className="certificate-status" role="alert">
                        <p>{loadError}</p>
                        <button className="certificate-retry" type="button" onClick={() => setReloadCount((count) => count + 1)}>
                            Try again
                        </button>
                    </div>
                )}
                {!loadError && certificates.length === 0 && (
                    <p className="certificate-status" role="status">No certificates to show yet.</p>
                )}

                {!loadError && certificates.length > 0 && (
                    <>
                        <section className="certificate-grid" aria-label="Certificate showcase">
                            {certificates.map((certificate) => (
                                <CertificateCard
                                    key={certificate.id}
                                    certificate={certificate}
                                    onOpen={openCertificate}
                                />
                            ))}
                        </section>
                        <p className="certificate-disclaimer">Sample certificate details are placeholders and can be replaced with verified credentials.</p>
                    </>
                )}
            </div>

            {selectedCertificate && (
                <CertificatePreview
                    certificate={selectedCertificate}
                    closeButtonRef={closeButtonRef}
                    onClose={() => setSelectedCertificate(null)}
                />
            )}
        </main>
    );
}
