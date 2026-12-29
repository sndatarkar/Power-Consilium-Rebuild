import { Link } from 'react-router-dom';
import './HomePage.css';
import './ServicesPage.css';

const allServices = [
  { title: 'Pan India UPS AMC Services', desc: 'Card-level repair services for all UPS makes and models with quick turnaround time.', image: '/images/pan-india-ups-amc-service.jpg', link: '/services/pan-india-ups-amc' },
  { title: 'UPS Installation', desc: 'Expert installation and commissioning services ensuring seamless setup and operation of UPS systems and power infrastructure.', image: '/images/ups-installation-service.jpg', link: '/services/ups-installation' },
  { title: 'Supply of UPS on Rent', desc: 'Convenient UPS rental service for events, projects, and emergency requirements.', image: '/images/service-rental.jpg', link: '/services/supply-of-ups-on-rent' },
  { title: 'UPS Battery Supply and Replacement', desc: 'Reliable battery supply and replacement for all UPS systems.', image: '/images/ups-battery-supply-replacement-service.jpg', link: '/services/ups-battery-supply-replacement' },
  { title: 'Inverter Battery Supply', desc: 'Get reliable inverter battery supply and replacement support for commercial and industrial power backup requirements.', image: '/images/inverter-battery-supply-service.jpg', link: '/services/battery-supply-replacement' },
  { title: 'Battery on Rent', desc: 'Flexible battery rental solutions for commercial and industrial inverter and UPS backup requirements.', image: '/images/battery-on-rent-service.jpg', link: '/services/battery-on-rent' },
  { title: 'Supply of Online UPS', desc: 'Supply of genuine Online UPS systems for offices, industries, hospitals, IT infrastructure, commercial buildings and data centers across India.', image: '/images/supply-of-online-ups-service.jpg', link: '/services/supply-of-online-ups' },
  { title: 'Voltage Stabilizer', desc: 'Voltage stabilizer solutions for home, commercial and industrial power protection requirements.', image: '/images/voltage-stabilizer-service.jpg', link: '/services/voltage-stabilizer' },
];

function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-page-hero">
        <div className="container">
          <span className="section-label">Our Services</span>
          <h1>Superior Products, Expert Guidance, Responsive Support</h1>
          <p className="services-page-desc">
            Power Consilium System delivers comprehensive UPS and power infrastructure services across India. From AMC and installation to battery supply, rental and energy audits — explore our full range of services.
          </p>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="services-grid">
            {allServices.map((service) => (
              <div className="service-card" key={service.title}>
                <img src={service.image} alt={service.title} className="service-card-image" loading="eager" />
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  {service.link ? (
                    <Link to={service.link} className="service-card-link">
                      Learn More
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </Link>
                  ) : (
                    <span className="service-card-link service-card-link-muted" aria-disabled="true">
                      Learn More
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;