import { useEffect, useRef, useState } from 'react';
import certificateData from './certificates.json';

function getCertificateImage(image) {
    const publicUrl = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
    return `${publicUrl}/certificates/${encodeURIComponent(image)}`;
}

function CertificateCard({ certificate, onOpen }) {
    const handleKeyDown = (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            if (certificate.link) {
                window.open(certificate.link, '_blank', 'noopener noreferrer');
            } else {
                onOpen(certificate, event.currentTarget);
            }
        }
    };

    const handleClick = (event) => {
        if (certificate.link) {
            window.open(certificate.link, '_blank', 'noopener noreferrer');
        } else {
            onOpen(certificate, event.currentTarget);
        }
    };

    return (
        <article
            className={`certificate-card ${certificate.link ? 'linkable' : ''}`}
            role="button"
            tabIndex={certificate.link ? undefined : 0}
            aria-labelledby={`${certificate.id}-title`}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
        >
            <img className="certificate-card-image" src={getCertificateImage(certificate.image)} alt={`Certificate for ${certificate.name}`} />
            <div className="certificate-card-body">
                <div className="certificate-card-meta">
                    <span className="certificate-specialization">{certificate.specialization}</span>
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
                <p className="certificate-view-hint">
                    {certificate.link ? (
                        <>
                            Click to open certificate link <span aria-hidden="true">&rarr;</span>
                        </>
                    ) : (
                        <>
                            Select to view certificate <span aria-hidden="true">&rarr;</span>
                        </>
                    )}
                </p>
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
                    alt={`Large certificate preview for ${certificate.name}`}
                />
            </section>
        </div>
    );
}

export default function Certificate({ Mode = 'dark', text = 'light' }) {
    const [certificates] = useState(certificateData);
    const [selectedCertificate, setSelectedCertificate] = useState(null);
    const closeButtonRef = useRef(null);
    const triggerRef = useRef(null);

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

    return (
        <main className={`certificate-page ${Mode} text-${text}`}>
            <div className="container certificate-container">
                <header className="certificate-header">
                    <p className="eyebrow">MILESTONES & GROWTH</p>
                    <h1>Certificates</h1>
                    <p>A collection of learning milestones, hands-on work, and skills I’m building.</p>
                    <span className="certificate-count">{`${String(certificates.length).padStart(2, '0')} CERTIFICATES`}</span>
                </header>

                {certificates.length === 0 && (
                    <p className="certificate-status" role="status">No certificates to show yet.</p>
                )}

                {certificates.length > 0 && (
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
                        <p className="certificate-disclaimer">Verified certificates and their issue details are listed above.</p>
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
