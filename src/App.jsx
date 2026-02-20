import React from 'react';
import './App.css';

// Composant pour les sections alternées (Transform / Stand out)
const FeatureSection = ({ title, description, linkColor, imageClass, reverse }) => (
    <section className={`feature-row ${reverse ? 'row-reverse' : ''}`}>
        <div className="feature-text">
            <div className="text-container">
                <h2>{title}</h2>
                <p>{description}</p>
                <a href="#" className={`learn-more ${linkColor}`}>Learn More</a>
            </div>
        </div>
        <div className={`feature-image ${imageClass}`}></div>
    </section>
);

// Composant pour les services avec texte superposé (Cherry / Orange)
const ServiceTile = ({ title, description, type }) => (
    <div className={`service-tile ${type}`}>
        <div className="service-content">
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    </div>
);

function App() {
    return (
        <div className="wrapper">
            {/* HEADER & HERO */}
            <header className="hero">
                <nav className="navbar">
                    <div className="logo">sunnyside</div>
                    <ul className="nav-links">
                        <li><a href="#">About</a></li>
                        <li><a href="#">Services</a></li>
                        <li><a href="#">Projects</a></li>
                        <li><button className="contact-btn">Contact</button></li>
                    </ul>
                </nav>
                <h1>We are creatives</h1>
            </header>

            <main>
                {/* SECTION 1 & 2 (Alternées) */}
                <FeatureSection
                    title="Transform your brand"
                    description="We are a full-service creative agency specializing in helping brands grow fast. Engage your clients through compelling visuals that do most of the marketing for you."
                    linkColor="yellow"
                    imageClass="img-transform"
                />
                <FeatureSection
                    title="Stand out to the right audience"
                    description="Using a collaborative formula of designers, researchers, photographers, copywriters, and production specialists, we’ll deliver stunning outcomes."
                    linkColor="soft-red"
                    imageClass="img-stand-out"
                    reverse={true}
                />

                {/* SECTION 3 (Services) */}
                <section className="services-grid">
                    <ServiceTile
                        type="cherry"
                        title="Graphic Design"
                        description="Great design makes you memorable. We deliver artwork that underscores your brand message and captures potential clients’ attention."
                    />
                    <ServiceTile
                        type="orange"
                        title="Photography"
                        description="Increase your credibility by getting the most stunning, high-quality photos that improve your business image."
                    />
                </section>

                {/* GALERIE FINALE */}
                <section className="footer-gallery">
                    <div className="gallery-img img-milk"></div>
                    <div className="gallery-img img-orange-slice"></div>
                    <div className="gallery-img img-cone"></div>
                    <div className="gallery-img img-sugar"></div>
                </section>
            </main>

            {/* FOOTER */}
            <footer className="main-footer">
                <div className="footer-logo">sunnyside</div>
                <div className="footer-links">
                    <a href="#">About</a>
                    <a href="#">Services</a>
                    <a href="#">Projects</a>
                </div>
                <div className="social-icons">
                    {/* Ajoute tes icônes ici */}
                </div>
            </footer>
        </div>
    );
}

export default App;