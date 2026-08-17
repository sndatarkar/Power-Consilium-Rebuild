import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getServiceById } from '../data/services';
import './ServicePage.css';

const iconPaths = {
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10',
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
  tool: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
  check: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10M9 12l2 2 4-4',
  battery: 'M7 7h10M7 12h10M7 17h10',
  file: 'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z',
  map: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  clock: 'M12 6v6l4 2',
  heart: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10',
  search: 'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z',
  zap: 'M13 2L3 14h9l-1 10 10-12h-9l1-10z',
  settings: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
};

function ServicePage() {
  const { serviceId } = useParams();
  const service = getServiceById(serviceId);
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveFaq(0);
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el, i) => {
      el.style.transitionDelay = (i % 3) * 0.1 + 's';
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [serviceId]);

  if (!service) return <div className="container" style={{ padding: '200px 0', textAlign: 'center' }}><h2>Service not found</h2></div>;

  return (
    <div className="service-page">
      {/* Hero */}
      <section className="sp-hero">
        <div className="container">
          <div className="sp-hero-grid">
            <div>
              <span className="section-label">Our Services</span>
              <h1>{service.title}</h1>
              <p className="sp-hero-desc">{service.shortDesc}</p>
              <div className="sp-hero-features">
                {service.features.slice(0, 4).map((f) => (
                  <div className="sp-feature-item" key={f.title}>
                    <div className="sp-feature-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths[f.icon] || iconPaths.shield}/></svg>
                    </div>
                    {f.title}
                  </div>
                ))}
              </div>
              <div className="sp-hero-buttons">
                <a href="#contact" className="sp-btn-primary">Get a Quote</a>
              </div>
            </div>
            <div className="sp-hero-image-wrap">
              <img src={service.heroImage} alt={service.title} className="sp-hero-image" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="sp-about">
        <div className="container">
          <span className="section-label reveal">About the Service</span>
          <div className="sp-about-grid">
            <div className="sp-about-content reveal from-left">
              <h2>Complete {service.title} Solutions Across India</h2>
              <p>Power Consilium System delivers end-to-end {service.title.toLowerCase()} designed to keep your critical power infrastructure running without interruption. Our certified engineers work across all major UPS brands including Schneider, EATON, VERTIV, Numeric, and more.</p>
              <p>Every engagement includes detailed health check reports, genuine spare parts, battery performance assessments, and proactive recommendations to extend equipment life.</p>
            </div>
            <div className="reveal from-right">
              <img src={service.aboutImage} alt={service.title} className="sp-about-image" />
            </div>
          </div>
        </div>
      </section>

      {/* What It Offers */}
      <section className="sp-offers">
        <div className="container">
          <div className="sp-offers-grid">
            <div className="reveal from-left">
              <img src={service.heroImage} alt={service.title} className="sp-offers-image" />
            </div>
            <div className="sp-offers-content reveal from-right">
              <span className="section-label">What It Offers</span>
              <h2>Everything You Need Under One Service</h2>
              <div className="sp-checklist">
                {['Preventive Maintenance', 'Card-Level Repair', 'Emergency Breakdown Support', 'Genuine Spare Parts', 'PAN India Service Network', 'Annual Health Checkups'].map((item) => (
                  <div className="sp-check-item" key={item}>
                    <div className="sp-check-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <a href="#contact" className="sp-btn-primary" style={{ marginTop: '1rem' }}>Get a Free Consultation</a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="sp-features">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Our Features</span>
            <h2>What&apos;s Included in Our {service.title}</h2>
          </div>
          <div className="sp-features-grid">
            {service.features.map((f) => (
              <div className="sp-feature-card reveal" key={f.title}>
                <div className="sp-feature-card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths[f.icon] || iconPaths.shield}/></svg>
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="sp-why">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">Why Choose Us</span>
            <h2>Why Businesses Trust Our Services</h2>
          </div>
          <div className="sp-why-grid">
            <div className="reveal from-left">
              <img src={service.heroImage} alt={service.title} className="sp-why-image" />
            </div>
            <div className="sp-why-list reveal from-right">
              {service.benefits.map((b) => (
                <div className="sp-why-card" key={b.title}>
                  <div className="sp-why-card-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths[b.icon] || iconPaths.shield}/></svg>
                  </div>
                  <div>
                    <h3>{b.title}</h3>
                    <p>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sp-faq">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-label">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="sp-faq-grid">
            <div className="sp-accordion reveal">
              {service.faqs.map((faq, index) => (
                <div className={`accordion-item ${activeFaq === index ? 'active' : ''}`} key={faq.q}>
                  <button 
                    className="accordion-trigger" 
                    aria-expanded={activeFaq === index ? 'true' : 'false'}
                    onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                  >
                    <h3>{faq.q}</h3>
                    <span className="accordion-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </span>
                  </button>
                  <div className="accordion-content">
                    <div className="accordion-body">{faq.a}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicePage;
