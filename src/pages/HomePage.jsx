import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Zap, Shield, Clock, Users, MapPin, Battery, Phone, Mail, Settings, Search, FileText, Wrench, Building2, Heart, Server, Banknote, Stethoscope, Factory, GraduationCap, ShoppingCart, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import HeroSlider from '../components/HeroSlider';
import './HomePage.css';

const aboutFeatures = [
  'PAN India UPS service network',
  'Multi-brand UPS expertise',
  'Card-level repair & diagnostics',
  'Genuine spare parts & batteries',
  'Preventive maintenance contracts',
  'Emergency breakdown support',
];

const statCards = [
  { label: 'UPS Units Managed', value: '1000+', icon: Zap },
  { label: 'Happy Clients', value: '500+', icon: Users },
  { label: 'Service Locations', value: '70+', icon: MapPin },
  { label: 'Years of Experience', value: '13+', icon: Clock },
];

const services = [
  { title: 'Pan India UPS AMC Services', desc: 'Card-level repair services for all UPS makes and models with quick turnaround time.', image: '/images/pan-india-ups-amc-service.jpg', link: '/services/pan-india-ups-amc' },
  { title: 'UPS Installation', desc: 'Expert installation and commissioning services ensuring seamless setup and operation of UPS systems and power infrastructure.', image: '/images/ups-installation-service.jpg', link: '/services/ups-installation' },
  { title: 'Supply of UPS on Rent', desc: 'Convenient UPS rental service for events, projects, and emergency requirements.', image: '/images/service-rental.jpg', link: '/services/supply-of-ups-on-rent' },
  { title: 'UPS Battery Supply and Replacement', desc: 'Reliable battery supply and replacement for all UPS systems.', image: '/images/ups-battery-supply-replacement-service.jpg', link: '/services/ups-battery-supply-replacement' },
  { title: 'Inverter Battery Supply', desc: 'Get reliable inverter battery supply and replacement support for commercial and industrial power backup requirements.', image: '/images/inverter-battery-supply-service.jpg', link: '/services/battery-supply-replacement' },
  { title: 'Supply of Online UPS', desc: 'Supply of genuine Online UPS systems for offices, industries, hospitals, IT infrastructure, commercial buildings and data centers across India.', image: '/images/supply-of-online-ups-service.jpg', link: '/services/supply-of-online-ups' },
];

const powerSolutions = [
  {
    title: 'Online UPS Systems',
    items: ['APC Online UPS', 'Vertiv Online UPS', 'Eaton Online UPS', 'Emerson Online UPS', 'Numeric Online UPS'],
  },
  {
    title: 'Offline UPS Systems',
    items: ['Luminous Offline UPS', 'Microtek Offline UPS', 'Numeric Offline UPS', 'APC Offline UPS'],
  },
  {
    title: 'UPS Batteries',
    items: ['Exide UPS Batteries', 'Amaron UPS Batteries', 'Luminous UPS Batteries', 'APC UPS Batteries'],
  },
  {
    title: 'Power Accessories',
    items: ['SNMP Cards', 'Battery Cabinets', 'Parallel Kits', 'Power Distribution Units'],
  },
];

const oemBrands = [
  { name: 'APC', logo: '/images/brands/apc.svg' },
  { name: 'Vertiv', logo: '/images/brands/vertiv.svg' },
  { name: 'Eaton', logo: '/images/brands/eaton.png' },
  { name: 'Emerson', logo: '/images/brands/emerson.svg' },
  { name: 'Numeric', logo: '/images/brands/numeric.svg' },
  { name: 'Schneider', logo: '/images/brands/schneider.svg' },
  { name: 'Delta', logo: '/images/brands/delta.svg' },
  { name: 'Riello', logo: '/images/brands/riello.svg' },
  { name: 'Legrand', logo: '/images/brands/legrand.webp' },
  { name: 'Luminous', logo: '/images/brands/luminous.webp' },
  { name: 'Microtek', logo: '/images/brands/microtek.svg' },
  { name: 'Exide', logo: '/images/brands/exide.png' },
  { name: 'Amaron', logo: '/images/brands/amaron.jpg' },
  { name: 'Fujielectric', logo: '/images/brands/fujielectric.svg' },
  { name: 'Best Power', logo: '/images/brands/best-power-equipments.jpg' },
  { name: 'Samsung SDI', logo: '/images/brands/samsung-sdi.svg' },
];

const whyChoose = [
  { title: 'PAN India Coverage', desc: 'Service engineers available across 70+ locations nationwide.', icon: MapPin },
  { title: 'Multi-Brand Expertise', desc: 'Support for APC, Vertiv, Eaton, Emerson, Numeric and more.', icon: Shield },
  { title: 'Fast Response', desc: 'Quick turnaround to minimize business downtime.', icon: Clock },
  { title: 'Experienced Team', desc: 'Highly trained professionals with years of UPS expertise.', icon: Users },
];

const industries = [
  { title: 'IT & Data Centers', icon: Server },
  { title: 'Banks & Finance', icon: Banknote },
  { title: 'Healthcare', icon: Stethoscope },
  { title: 'Manufacturing', icon: Factory },
  { title: 'Education', icon: GraduationCap },
  { title: 'Retail & E-Commerce', icon: ShoppingCart },
  { title: 'Telecommunications', icon: Phone },
  { title: 'Commercial Buildings', icon: Building2 },
];

const clientLogos = [
  { name: 'Adani', logo: '/images/clients/adani.jpg' },
  { name: 'AIG', logo: '/images/clients/aig.png' },
  { name: 'Akbar Travels', logo: '/images/clients/akbar-travels.jpg' },
  { name: 'DSB International', logo: '/images/clients/dsb-international-school.jpg' },
  { name: 'Dynacons', logo: '/images/clients/dynacons.jpg' },
  { name: 'Godrej Capital', logo: '/images/clients/godrej-capital.jpg' },
  { name: 'Godrej Housing', logo: '/images/clients/godrej-housing-finance.jpg' },
  { name: 'Informa', logo: '/images/clients/informa.jpg' },
  { name: 'Korn Ferry', logo: '/images/clients/kornferry.jpg' },
  { name: 'Liberty General', logo: '/images/clients/liberty-general-insurance.jpg' },
  { name: 'Pinebridge', logo: '/images/clients/pinebridge.jpg' },
  { name: 'Protium', logo: '/images/clients/protium.jpg' },
  { name: 'RRC Ventures', logo: '/images/clients/rrc-ventures.jpg' },
  { name: 'SBI', logo: '/images/clients/sbi.jpg' },
  { name: 'Tata AIG', logo: '/images/clients/tata-aig.jpg' },
  { name: 'Timezone', logo: '/images/clients/timezone.jpg' },
  { name: 'Wockhardt', logo: '/images/clients/wockhardt.jpg' },
  { name: 'Zee Learn', logo: '/images/clients/zeelearn.jpg' },
];

const expertStats = [
  { value: '1000+', label: 'UPS Units Managed', icon: Zap },
  { value: '500+', label: 'Happy Clients', icon: Users },
  { value: '70+', label: 'Service Locations', icon: MapPin },
  { value: '13+', label: 'Years of Experience', icon: Clock },
];

const oemMarquee = [...oemBrands, ...oemBrands];
const clientMarquee = [...clientLogos, ...clientLogos];

function HomePage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError('');

    const { error } = await supabase.from('contact_submissions').insert({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    });

    if (error) {
      setSubmitError(error.message || 'Something went wrong. Please try again.');
    } else {
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }
    setSubmitting(false);
  };

  return (
    <div className="home-page">
      {/* Hero Slider */}
      <HeroSlider />

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrap">
              <div className="about-collage">
                <img src="/images/about-team.jpg" alt="Power Consilium Team" />
                <img src="/images/service-repair.jpg" alt="UPS Service" />
                <img src="/images/service-installation.jpg" alt="UPS Installation" />
                <img src="/images/about-bg.jpg" alt="Power Consilium Office" />
              </div>
              <div className="about-experience-badge">
                <p className="about-badge-number">13+</p>
                <p className="about-badge-text">Years of Experience</p>
              </div>
            </div>
            <div className="about-content">
              <span className="section-label">Who We Are</span>
              <h2>Power Consilium System</h2>
              <p>
                Power Consilium System is a trusted provider of UPS AMC services, UPS supply, battery replacements and power backup solutions across India. We help businesses maintain reliable power infrastructure with expert guidance, quality products and responsive support.
              </p>
              <p>
                Our team works with leading UPS brands including APC, Vertiv, Eaton, Emerson, Numeric, Schneider and more, ensuring businesses get the right solution for their power requirements.
              </p>
              <ul className="about-features">
                {aboutFeatures.map((f) => (
                  <li key={f}>
                    <CheckCircle className="about-check-icon" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#services" className="about-learn-more">Learn More</a>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="stats-cards-section">
        <div className="container">
          <div className="about-stats-row">
            {statCards.map((s) => (
              <div className="about-stat-card" key={s.label}>
                <p className="about-stat-label">{s.label}</p>
                <div className="about-stat-top">
                  <s.icon className="about-stat-icon" />
                  <p className="about-stat-value">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Offer</span>
            <h2>Superior Products, Expert Guidance, Responsive Support</h2>
          </div>
          <div className="services-grid">
            {services.map((service) => (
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

      {/* Experts Stats / Why Choose Us */}
      <section id="why-choose-us" className="experts-stats-section">
        <div className="experts-stats-bg">
          <img src="/images/smart-solutions-banner.jpg" alt="" />
          <div className="experts-stats-overlay" />
        </div>
        <div className="experts-stats-bg-text" aria-hidden="true">
          <span>POWER</span>
          <span>CONSILIUM</span>
        </div>
        <div className="container">
          <div className="experts-stats-header">
            <span className="experts-stats-label">Why Choose Us</span>
            <h2>Your Trusted UPS Service Partner</h2>
            <p className="experts-stats-desc">
              Power Consilium System delivers comprehensive UPS solutions with a PAN India service network, experienced engineers and multi-brand expertise.
            </p>
          </div>
          <div className="experts-stats-grid">
            {expertStats.map((s) => (
              <div className="expert-stat-item" key={s.label}>
                <div className="expert-stat-row">
                  <s.icon className="expert-stat-icon" />
                  <p className="expert-stat-value">{s.value}</p>
                </div>
                <p className="expert-stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Power Solutions */}
      <section id="products" className="power-solutions-section">
        <div className="container">
          <div className="power-solutions-header">
            <span className="power-solutions-label">Our Products</span>
            <h2>Power Solutions We Offer</h2>
            <div className="power-solutions-divider" />
          </div>
          <div className="power-solutions-grid">
            {powerSolutions.map((s) => (
              <div className="power-solution-card" key={s.title}>
                <div className="power-solution-icon">
                  <Battery size={24} />
                </div>
                <h3>{s.title}</h3>
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a href="#services" className="power-solution-link">
                  Explore <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OEM Partners */}
      <section className="oem-partners-section">
        <div className="container">
          <div className="oem-partners-header">
            <h3>Our OEM Partners</h3>
          </div>
        </div>
        <div className="oem-marquee-wrap">
          <div className="oem-marquee-track">
            <ul className="oem-marquee-list">
              {oemMarquee.map((brand, i) => (
                <li className="oem-marquee-item" key={`${brand.name}-${i}`}>
                  <div className="oem-marquee-card">
                    <img src={brand.logo} alt={brand.name} loading="eager" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container">
          <div className="oem-partners-cta">
            <a href="#contact" className="oem-partners-btn">
              View All Partners <span>&rarr;</span>
            </a>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="industries-section">
        <div className="container">
          <div className="industries-header">
            <span className="industries-label">Industries We Serve</span>
            <h2>Trusted Across Industries</h2>
            <div className="industries-divider" />
          </div>
          <div className="industries-grid">
            {industries.map((ind) => (
              <div className="industries-card" key={ind.title}>
                <ind.icon className="industries-icon" />
                <h3>{ind.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Partners / Client Marquee */}
      <section className="trusted-partners-section">
        <div className="container">
          <div className="trusted-partners-header">
            <span className="trusted-partners-label">Our Clients</span>
            <h2>Trusted by Leading Organizations</h2>
            <p>We are proud to serve some of the most respected names across industries.</p>
          </div>
        </div>
        <div className="client-marquee-wrap">
          <div className="client-marquee-track">
            <ul className="client-marquee-list">
              {clientMarquee.map((client, i) => (
                <li className="client-marquee-item" key={`${client.name}-${i}`}>
                  <div className="client-marquee-card">
                    <img src={client.logo} alt={client.name} loading="eager" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="contact-heading">
            <h2>Get In Touch</h2>
            <div className="contact-heading-line" />
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Let&apos;s Discuss Your Power Requirements</h3>
              <p className="contact-info-desc">
                Whether you need UPS maintenance, supply, battery replacement or rental, our team is ready to help.
              </p>
              <div className="contact-items">
                <div className="contact-item">
                  <Phone className="contact-icon" />
                  <a href="tel:9653101292">9653101292</a>
                </div>
                <div className="contact-item">
                  <Mail className="contact-icon" />
                  <a href="mailto:sales@power-consilium.com">sales@power-consilium.com</a>
                </div>
                <div className="contact-item contact-item-start">
                  <MapPin className="contact-icon" />
                  <span>10, Krishnasthal Complex, 004 Ground Floor, Vanmali Building, Miragaon, Mira Road East, Thane, Maharashtra 401107</span>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="contact-form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>
              <div className="contact-form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>
              <div className="contact-form-group">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>
              <div className="contact-form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>
              {submitSuccess && (
                <div className="contact-form-success">
                  Message sent successfully! We will get back to you soon.
                </div>
              )}
              {submitError && (
                <div className="contact-form-error">
                  {submitError}
                </div>
              )}
              <button
                type="submit"
                className="contact-submit-btn"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    Sending...
                    <Loader2 size={18} className="contact-spinner" />
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="map-section">
        <div className="container">
          <div className="map-wrapper">
            <iframe
              src="https://www.google.com/maps?q=10%2C%20Krishnasthal%20Complex%2C%20004%20Ground%20Floor%2C%20Vanmali%20Building%2C%20Miragaon%2C%20Mira%20Road%20East%2C%20Thane%2C%20Maharashtra%20401107&output=embed"
              title="Power Consilium Location"
              allowFullScreen
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <h2>Ready to Power Up?</h2>
          <p>
            From UPS AMC to supply, battery replacement and rental, Power Consilium is your trusted partner for all power backup needs.
          </p>
          <a href="#contact" className="cta-btn">
            Get a Free Quote <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
