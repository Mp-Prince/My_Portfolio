import { useState } from 'react';
import { NavLink } from "react-router";

export default function NavBar(prop) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);
    const navLinks = [
        { label: 'Home', to: '/' },
        { label: 'Education', to: '/Education' },
        { label: 'Resume', to: '/Resume' },
        // { label: 'Certificates', to: '/Certificates' },
        // { label: 'Projects', to: '/Projects' },
    ];

    return (
        <nav className={`portfolio-nav ${prop.Mode}`} data-bs-theme={`${prop.Mode}`}>
            <div className="container portfolio-nav-inner">
                <NavLink to="/" className="brand-mark" end><span className="brand-symbol">&lt;/&gt;</span><span className="brand-name">Maheboob</span><span className="brand-dot">.</span></NavLink>
                <button className="navbar-toggler" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-controls="navbarNav" aria-expanded={isMenuOpen} aria-label="Toggle navigation">
                    <span className="menu-line"></span>
                    <span className="menu-line"></span>
                    <span className="menu-line"></span>
                </button>
                <div className={`navbar-collapse ${isMenuOpen ? 'show' : ''} text-${prop.text}`} id="navbarNav">
                    <ul className="navbar-nav portfolio-links ms-auto">
                        {navLinks.map((link) => (
                            <li className="nav-item" key={link.to}>
                                <NavLink
                                    to={link.to}
                                    className="nav-link"
                                    onClick={closeMenu}
                                    end={link.to === '/'}
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    <div className="theme-control">
                        <input
                            className="theme-toggle-input"
                            type="checkbox"
                            id="themeToggle"
                            onChange={prop.toggel}
                            checked={prop.Mode === 'light'}
                        />
                        <label className="theme-toggle" htmlFor="themeToggle" title={`Switch to ${prop.Mode === 'dark' ? 'light' : 'dark'} mode`}>
                            <span className="theme-icon theme-icon-moon" aria-hidden="true">☾</span>
                            <span className="theme-toggle-track" aria-hidden="true">
                                <span className="theme-toggle-thumb"></span>
                            </span>
                            <span className="theme-icon theme-icon-sun" aria-hidden="true">☀</span>
                            <span className="visually-hidden">
                                Switch to {prop.Mode === 'dark' ? 'light' : 'dark'} mode
                            </span>
                        </label>
                    </div>
                </div>
            </div>
        </nav>
    )
}
NavBar.defaultProps = {
    Mode: 'light',
    toggel: 'light',
    text : 'Dark'
}
