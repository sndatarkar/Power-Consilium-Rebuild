import { useState, useEffect } from 'react';
import { Shield, Phone, Wrench, CheckCircle, Battery, FileText, MapPin, Users, Clock, Heart, Search, Zap, Settings, ChevronDown, ArrowRight } from 'lucide-react';
import './UpsAmcPage.css';

const heroUsps = [
  { icon: MapPin, text: 'PAN India Service Network', desc: 'UPS maintenance support across multiple cities and locations.' },
  { icon: Shield, text: 'Multi-Brand UPS Expertise', desc: 'Support for major UPS brands and systems.' },
  { icon: Wrench, text: 'Preventive Maintenance', desc: 'Regular inspections and maintenance to identify potential issues early.' },
  { icon: Phone, text: 'Emergency Support', desc: 'Technical assistance for critical UPS breakdowns and power issues.' },
];

const aboutChecklist = [
  'Preventive UPS maintenance',
  'UPS system inspection and testing',
  'Battery health monitoring',
  'UPS repair and troubleshooting',
  'Emergency breakdown support',
  'Card-level repair',
  'Genuine spare parts',
  'UPS battery replacement',
  'Performance reporting',
  'Technical assistance',
];

const includedFeatures = [
  { icon: Wrench, title: 'Preventive Maintenance', desc: 'Regular inspection, testing and servicing help identify potential issues before they affect UPS performance. Preventive maintenance can help businesses maintain system efficiency and reduce the risk of unexpected outages.' },
  { icon: Phone, title: 'Emergency Breakdown Support', desc: 'UPS failures can affect critical operations. Our UPS repair service provides technical assistance for troubleshooting and emergency breakdown requirements.' },
  { icon: Settings, title: 'Card-Level Repair', desc: 'Our technical team can diagnose UPS system faults at the component and card level where applicable, helping avoid unnecessary replacement of complete units.' },
  { icon: CheckCircle, title: 'Genuine Spare Parts', desc: 'Where replacement is required, genuine or appropriate replacement components can help maintain the reliability and performance of the UPS system.' },
  { icon: Battery, title: 'Battery Health Monitoring', desc: 'UPS batteries are critical to backup performance. Regular battery inspection and monitoring help identify battery-related issues and determine when UPS battery replacement may be required.' },
  { icon: FileText, title: 'Performance Reporting', desc: 'Maintenance visits can include system health checks and service reports, helping businesses maintain records of UPS condition, observations and recommended actions.' },
];

const upsTypes = [
  { title: 'Online UPS Service', desc: 'Our online UPS service supports systems used where continuous and stable backup power is important, including IT infrastructure, data centers and critical business operations.' },
  { title: 'Industrial UPS Service', desc: 'Our industrial UPS service is designed for businesses that depend on reliable backup power for manufacturing, industrial equipment and critical electrical infrastructure.' },
  { title: 'UPS Service for Data Centers', desc: 'Data centers require dependable backup power to protect critical IT infrastructure. Regular UPS maintenance helps identify system and battery issues that could contribute to downtime.' },
  { title: 'UPS Service for Commercial Establishments', desc: 'We provide UPS maintenance and service support for offices, commercial buildings, businesses and other facilities that rely on backup power for daily operations.' },
];

const brands = [
  { name: 'APC', logo: '/images/brands/apc.svg' },
  { name: 'Vertiv', logo: '/images/brands/vertiv.svg' },
  { name: 'Eaton', logo: '/images/brands/eaton.png' },
  { name: 'Emerson', logo: '/images/brands/emerson.svg' },
  { name: 'Numeric', logo: '/images/brands/numeric.svg' },
  { name: 'Schneider', logo: '/images/brands/schneider.svg' },
  { name: 'Delta', logo: '/images/brands/delta.svg' },
];

const serviceProcess = [
  { num: '01', title: 'UPS System Assessment', desc: 'We understand your UPS model, capacity, application and current maintenance requirements.' },
  { num: '02', title: 'Site Inspection', desc: 'Our technical team assesses the UPS system, batteries, connections and operating condition.' },
  { num: '03', title: 'Preventive Maintenance', desc: 'Scheduled maintenance and testing are performed according to the agreed AMC scope.' },
  { num: '04', title: 'Fault Detection & Repair', desc: 'Potential faults are diagnosed and repair recommendations are provided where required.' },
  { num: '05', title: 'Performance Monitoring', desc: 'Service observations and equipment health information are documented to support ongoing maintenance.' },
  { num: '06', title: 'Ongoing Technical Support', desc: 'Your AMC continues with scheduled maintenance and support according to the agreed service terms.' },
];

const whyChoose = [
  { icon: MapPin, title: 'PAN India UPS Service Network', desc: 'Our service coverage extends across major cities and business locations, allowing organizations to access UPS maintenance support across India.' },
  { icon: Users, title: 'Experienced Technical Team', desc: 'UPS maintenance requires technical knowledge of electrical systems, batteries, controls and UPS components. Our service team provides inspection, troubleshooting and maintenance support.' },
  { icon: Wrench, title: 'Preventive Maintenance Approach', desc: 'Regular maintenance helps identify developing issues before they become major failures, supporting better UPS uptime and equipment performance.' },
  { icon: Shield, title: 'Multi-Brand Expertise', desc: 'Businesses with different UPS brands can access service support without necessarily depending on a single equipment manufacturer.' },
  { icon: Clock, title: 'Faster Technical Assistance', desc: 'Timely technical support can help businesses minimize the impact of UPS failures and power-related issues on critical operations.' },
  { icon: Heart, title: 'Focus on Equipment Reliability', desc: 'Our UPS AMC approach focuses on regular inspection, maintenance, testing and timely recommendations to help keep UPS systems operating reliably.' },
];

const coverage = [
  {
    region: 'North India',
    cities: 'Jammu, Himachal Pradesh, Chandigarh, Delhi, Gurgaon, Noida, Ghaziabad, Lucknow, Jaipur, Udaipur, Bhopal, Chandigarh and surrounding locations.',
  },
  {
    region: 'West India',
    cities: 'Mumbai, Pune, Nashik, Ahmedabad, Vadodara, Surat, Goa, Indore, Kolhapur and surrounding locations.',
  },
  {
    region: 'South India',
    cities: 'Bangalore, Hyderabad, Chennai, Coimbatore, Madurai, Kochi, Pondicherry, Visakhapatnam and other locations.',
  },
  {
    region: 'East & Central India',
    cities: 'Kolkata, Bhubaneswar, Guwahati, Patna, Ranchi, Raipur, Nagpur, Siliguri, Varanasi, Rajahmundry and other locations.',
  },
];

const faqs = [
  { q: 'What is a UPS AMC service?', a: 'A UPS AMC service is an annual maintenance contract that provides scheduled maintenance and technical support for an organization\'s UPS system. Depending on the agreement, it can include preventive maintenance, inspection, troubleshooting, repair support and battery checks.' },
  { q: 'Why is UPS annual maintenance important?', a: 'Regular UPS maintenance helps identify potential equipment and battery issues before they cause unexpected failures. It can also support reliable backup performance and help reduce unplanned downtime.' },
  { q: 'Do you provide PAN India UPS AMC services?', a: 'Yes. Power Consilium provides UPS AMC and maintenance support across multiple locations in India, covering major business cities and service locations.' },
  { q: 'Which UPS brands do you service?', a: 'Power Consilium supports multiple major UPS brands. These can include APC, Vertiv, Eaton, Emerson, Numeric and other brands, subject to the specific UPS model and service requirements.' },
  { q: 'Do you provide an online UPS AMC?', a: 'Yes. Online UPS systems can be covered under AMC depending on the equipment, capacity and agreed maintenance requirements.' },
  { q: 'Do you provide industrial UPS AMC services?', a: 'Yes. Industrial UPS systems can be supported through preventive maintenance, inspection, troubleshooting and repair services based on the system and AMC scope.' },
  { q: 'Does UPS AMC include battery replacement?', a: 'Battery replacement depends on the terms of the AMC agreement. Battery health can be inspected during maintenance, and replacement can be recommended when required.' },
  { q: 'Do you provide emergency UPS repair services?', a: 'Emergency UPS repair and breakdown support can be provided depending on the service agreement, location and nature of the UPS issue.' },
  { q: 'What information is required to get a UPS AMC quotation?', a: 'Typically, the UPS brand, model, capacity in KVA, number of UPS systems, installation location and current service requirements are useful for preparing an AMC quotation.' },
  { q: 'Do you provide UPS service for data centers?', a: 'Yes. UPS maintenance can be provided for data centers and other critical infrastructure where reliable backup power is required.' },
];

function UpsAmcPage() {
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveFaq(0);
    const reveals = document.querySelectorAll('.ups-reveal');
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
  }, []);

  return (
    <div className="ups-page">
      {/* Hero */}
      <section className="ups-hero">
        <div className="container">
          <div className="ups-hero-grid">
            <div>
              <span className="section-label">UPS AMC Services</span>
              <h1>UPS AMC Services for Reliable Power Backup Across India</h1>
              <p className="ups-hero-desc">
                Get reliable PAN India UPS AMC services with preventive maintenance, UPS inspection, repair support, battery health checks, and emergency assistance for online, industrial, data center, and commercial UPS systems.
              </p>
              <div className="ups-hero-usps">
                {heroUsps.map((u) => (
                  <div className="ups-usp-item" key={u.text}>
                    <div className="ups-usp-icon">
                      <u.icon size={16} />
                    </div>
                    <div>
                      <strong>{u.text}</strong>
                      <span>{u.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="ups-hero-buttons">
                <a href="#contact" className="ups-btn-primary">Get a UPS AMC Quote</a>
              </div>
            </div>
            <div className="ups-hero-image-wrap">
              <img src="/images/pan-india-ups-amc-service.jpg" alt="UPS AMC Services" className="ups-hero-image" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="ups-about">
        <div className="container">
          <span className="section-label ups-reveal">About the Service</span>
          <div className="ups-about-grid">
            <div className="ups-about-content ups-reveal from-left">
              <h2>Complete UPS Annual Maintenance Contract Solutions Across India</h2>
              <p>
                Power Consilium System provides UPS AMC services designed to help businesses maintain the performance, reliability and operational continuity of their UPS systems. An annual maintenance contract provides a structured approach to UPS maintenance, allowing potential issues to be identified before they result in unexpected failures or costly downtime.
              </p>
              <p>
                Our UPS AMC service can include preventive maintenance, system inspection, performance testing, battery health checks, troubleshooting, repair services and technical assistance based on the requirements of your UPS system and service agreement.
              </p>
              <p>
                Our service approach covers different UPS applications, including online UPS, industrial UPS, data center UPS and UPS systems used in commercial establishments.
              </p>
              <p>
                For organizations operating critical infrastructure, regular UPS maintenance is essential for maintaining reliable backup power and supporting uninterrupted business operations.
              </p>
            </div>
            <div className="ups-reveal from-right">
              <img src="/images/service-installation.jpg" alt="UPS Maintenance" className="ups-about-image" />
            </div>
          </div>
        </div>
      </section>

      {/* What It Offers */}
      <section className="ups-offers">
        <div className="container">
          <div className="ups-offers-grid">
            <div className="ups-reveal from-left">
              <img src="/images/service-repair.jpg" alt="UPS AMC Service" className="ups-offers-image" />
            </div>
            <div className="ups-offers-content ups-reveal from-right">
              <span className="section-label">What It Offers</span>
              <h2>What Our UPS AMC Service Covers</h2>
              <div className="ups-checklist">
                {aboutChecklist.map((item) => (
                  <div className="ups-check-item" key={item}>
                    <div className="ups-check-icon">
                      <CheckCircle size={14} />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
              <a href="#contact" className="ups-btn-primary" style={{ marginTop: '1rem' }}>Get a Free UPS AMC Consultation</a>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="ups-included">
        <div className="container">
          <div className="section-header ups-reveal">
            <span className="section-label">What&apos;s Included</span>
            <h2>What&apos;s Included in Our UPS AMC Services?</h2>
            <p className="section-subtitle">Our UPS maintenance service is structured around preventive care, technical support and timely intervention to help reduce unexpected UPS failures.</p>
          </div>
          <div className="ups-included-grid">
            {includedFeatures.map((f) => (
              <div className="ups-included-card ups-reveal" key={f.title}>
                <div className="ups-included-icon">
                  <f.icon size={26} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types of UPS */}
      <section className="ups-types">
        <div className="container">
          <div className="section-header ups-reveal">
            <span className="section-label">UPS Types</span>
            <h2>UPS Systems We Maintain and Service</h2>
          </div>
          <div className="ups-types-grid">
            {upsTypes.map((t) => (
              <div className="ups-type-card ups-reveal" key={t.title}>
                <div className="ups-type-icon">
                  <Zap size={28} />
                </div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="ups-brands">
        <div className="container">
          <div className="section-header ups-reveal">
            <span className="section-label">Brands We Support</span>
            <h2>Multi-Brand UPS AMC Service Provider</h2>
            <p className="section-subtitle">Power Consilium&apos;s service page design currently highlights support for major UPS brands, including Schneider/Eaton, Vertiv, Numeric and others.</p>
          </div>
          <div className="ups-brands-grid ups-reveal">
            {brands.map((b) => (
              <div className="ups-brand-logo-card" key={b.name}>
                <img src={b.logo} alt={b.name} loading="eager" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="ups-process">
        <div className="container">
          <div className="section-header ups-reveal">
            <span className="section-label">Service Process</span>
            <h2>How Our UPS AMC Service Works</h2>
          </div>
          <div className="ups-process-grid">
            {serviceProcess.map((s) => (
              <div className="ups-process-card ups-reveal" key={s.num}>
                <div className="ups-process-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="ups-why">
        <div className="container">
          <div className="section-header ups-reveal">
            <span className="section-label">Why Choose Us</span>
            <h2>Why Businesses Choose Our UPS AMC Services</h2>
          </div>
          <div className="ups-why-grid">
            {whyChoose.map((w) => (
              <div className="ups-why-card ups-reveal" key={w.title}>
                <div className="ups-why-icon">
                  <w.icon size={22} />
                </div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAN India Coverage */}
      <section className="ups-coverage">
        <div className="container">
          <div className="section-header ups-reveal">
            <span className="section-label">PAN India Coverage</span>
            <h2>PAN India UPS AMC Services</h2>
            <p className="section-subtitle">Power Consilium provides UPS AMC and service support across a growing network of cities and business locations in India.</p>
          </div>
          <div className="ups-coverage-grid">
            {coverage.map((c) => (
              <div className="ups-coverage-card ups-reveal" key={c.region}>
                <div className="ups-coverage-region">
                  <MapPin size={18} />
                  <h3>{c.region}</h3>
                </div>
                <p>{c.cities}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ups-faq">
        <div className="container">
          <div className="section-header ups-reveal">
            <span className="section-label">FAQ</span>
            <h2>Frequently Asked Questions About UPS AMC Services</h2>
          </div>
          <div className="ups-faq-grid">
            <div className="ups-accordion ups-reveal">
              {faqs.map((faq, index) => (
                <div className={`accordion-item ${activeFaq === index ? 'active' : ''}`} key={faq.q}>
                  <button
                    className="accordion-trigger"
                    aria-expanded={activeFaq === index ? 'true' : 'false'}
                    onClick={() => setActiveFaq(activeFaq === index ? -1 : index)}
                  >
                    <h3>{faq.q}</h3>
                    <span className="accordion-icon">
                      <ChevronDown size={14} />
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

      {/* Final CTA */}
      <section className="ups-cta">
        <div className="container">
          <div className="ups-cta-inner ups-reveal">
            <h2>Need UPS AMC Services?</h2>
            <p>Get reliable UPS maintenance and AMC support tailored to your business requirements.</p>
            <a href="#contact" className="ups-btn-cta">
              Talk to Our UPS Service Experts
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default UpsAmcPage;
