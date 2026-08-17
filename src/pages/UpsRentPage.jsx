import { useState, useEffect } from 'react';
import { Shield, Phone, Wrench, CheckCircle, Battery, FileText, MapPin, Users, Clock, Heart, Zap, Settings, ChevronDown, ArrowRight, Calendar, Building, Server, Banknote, Stethoscope, PartyPopper } from 'lucide-react';
import './UpsRentPage.css';

const heroUsps = [
  { icon: Calendar, text: 'Flexible Rental Options', desc: 'Choose a rental period based on your business requirement.' },
  { icon: Zap, text: 'Online & Industrial UPS', desc: 'UPS systems for offices, data centers, industrial and commercial applications.' },
  { icon: MapPin, text: 'PAN India Availability', desc: 'Rental solutions available across major business locations.' },
  { icon: Wrench, text: 'Installation & Technical Support', desc: 'Professional setup and support for reliable power backup.' },
];

const whenToRent = [
  'Need temporary power backup',
  'Are setting up a new office or facility',
  'Need backup during UPS replacement',
  'Are undertaking an expansion or installation project',
  'Require additional UPS capacity',
  'Need backup for an event or temporary setup',
  'Want to avoid purchasing a UPS for a short-term requirement',
  'Need a power solution while your existing UPS is under repair or maintenance',
];

const includedFeatures = [
  { icon: Settings, title: 'UPS System Selection', desc: 'We help identify a suitable UPS system based on your load, application, required backup time and installation requirements.' },
  { icon: Zap, title: 'Online UPS on Rent', desc: 'For sensitive and critical equipment, online UPS on rent can provide continuous power protection for applications such as servers, networking equipment, data centers and other critical infrastructure.' },
  { icon: Battery, title: 'Industrial UPS Rental', desc: 'Industrial applications may require higher-capacity UPS systems designed for demanding environments. Our industrial UPS rental solutions can be considered for manufacturing facilities, industrial projects and critical equipment.' },
  { icon: Wrench, title: 'UPS Installation', desc: 'The rental service can include professional UPS installation, configuration and commissioning based on the equipment and site requirements.' },
  { icon: Battery, title: 'UPS Battery & Backup Support', desc: 'UPS performance depends not only on the UPS unit but also on its battery configuration. Depending on the rental arrangement, the solution can include the required UPS battery or battery bank for the specified backup requirement.' },
  { icon: Phone, title: 'Technical Support', desc: 'Technical assistance helps businesses address operational issues during the rental period and maintain reliable power backup.' },
];

const upsTypes = [
  { icon: Zap, title: 'Online UPS on Rent', desc: 'Online UPS systems are suitable for applications where reliable and continuous power protection is important. They can be considered for servers, data centers, medical equipment, communication systems and other sensitive loads.' },
  { icon: Zap, title: 'Single-Phase UPS on Rent', desc: 'Single-phase systems can be suitable for offices, smaller commercial applications and equipment operating on single-phase power.' },
  { icon: Zap, title: 'Three-Phase UPS on Rent', desc: 'Three-phase UPS systems are generally used for higher-capacity commercial and industrial applications where the electrical infrastructure and load require three-phase power protection.' },
  { icon: Zap, title: 'Industrial UPS on Rent', desc: 'Industrial UPS systems can provide backup power for manufacturing facilities, industrial equipment, critical processes and temporary project requirements.' },
  { icon: Zap, title: 'KVA UPS Rental', desc: 'The required capacity can vary from smaller UPS units to high-capacity systems. UPS systems ranging from 1 KVA to 500 KVA can be available, subject to requirement and availability.' },
];

const applications = [
  { icon: Server, title: 'UPS on Rent for Data Centers', desc: 'Data centers depend on stable power for servers, networking equipment and critical IT infrastructure. Online UPS rental can provide temporary or additional backup capacity during expansion, maintenance or infrastructure changes.' },
  { icon: Building, title: 'UPS on Rent for Offices', desc: 'Offices may require temporary power backup during relocation, expansion, equipment installation or replacement of an existing UPS system.' },
  { icon: Wrench, title: 'UPS on Rent for Industrial Applications', desc: 'Manufacturing and industrial facilities may require higher-capacity backup during equipment installation, maintenance, expansion or temporary power requirements.' },
  { icon: Banknote, title: 'UPS on Rent for Banks & Financial Facilities', desc: 'Reliable backup power can help protect IT systems, networking equipment and essential infrastructure used by financial organizations.' },
  { icon: Stethoscope, title: 'UPS on Rent for Healthcare', desc: 'Healthcare facilities may require dependable backup for critical systems and medical equipment where power interruptions can affect operations.' },
  { icon: PartyPopper, title: 'UPS on Rent for Events & Temporary Projects', desc: 'Events, exhibitions and temporary installations may need power backup for a specific period. Renting allows businesses to access the required equipment without purchasing it for a one-time requirement.' },
];

const whyChoose = [
  { icon: Calendar, title: 'Flexible Rental Solutions', desc: 'Rent a UPS based on your project requirements instead of purchasing a new UPS system for a short-term need.' },
  { icon: Zap, title: 'Range of UPS Systems', desc: 'Choose from different UPS configurations and capacities based on your application and power requirements.' },
  { icon: Shield, title: 'Reliable Power Backup', desc: 'Our rental solutions are designed to help businesses maintain dependable backup power for critical equipment and operations.' },
  { icon: Wrench, title: 'Installation Support', desc: 'UPS installation and configuration can be arranged according to the system and site requirements.' },
  { icon: Phone, title: 'Technical Assistance', desc: 'Get support for equipment-related requirements during the agreed rental period.' },
  { icon: MapPin, title: 'PAN India Service Coverage', desc: 'Power Consilium provides UPS rental services across India, supporting businesses with flexible power backup solutions.' },
];

const coverage = [
  {
    region: 'North India',
    cities: 'Jammu, Himachal Pradesh, Chandigarh, Delhi, Gurgaon, Noida, Ghaziabad, Lucknow, Jaipur, Udaipur and surrounding locations.',
  },
  {
    region: 'West India',
    cities: 'Mumbai, Navi Mumbai, Pune, Nashik, Ahmedabad, Vadodara, Surat, Goa, Indore, Kolhapur and surrounding locations.',
  },
  {
    region: 'South India',
    cities: 'Bangalore, Hyderabad, Chennai, Coimbatore, Madurai, Kochi, Pondicherry, Visakhapatnam and surrounding locations.',
  },
  {
    region: 'East & Central India',
    cities: 'Kolkata, Bhubaneswar, Guwahati, Patna, Ranchi, Raipur, Nagpur, Siliguri, Varanasi, Rajahmundry and surrounding locations.',
  },
];

const serviceProcess = [
  { num: '01', title: 'Share Your Requirement', desc: 'Tell us your application, location, required capacity and expected rental duration.' },
  { num: '02', title: 'UPS Capacity Assessment', desc: 'Our team helps determine the suitable UPS capacity and system type based on your power requirements.' },
  { num: '03', title: 'Rental Plan', desc: 'We discuss the equipment, rental period, installation requirements and applicable service terms.' },
  { num: '04', title: 'Delivery & Installation', desc: 'The selected UPS system is delivered and installed according to the agreed requirements.' },
  { num: '05', title: 'Technical Support', desc: 'Technical assistance is provided during the rental period according to the agreed service scope.' },
];

const faqs = [
  { q: 'What is UPS on rent?', a: 'UPS on rent is a service that allows businesses to use a UPS system for a specific rental period instead of purchasing the equipment. Depending on the agreement, the rental service may include equipment, batteries, installation and technical support.' },
  { q: 'When should I rent a UPS instead of buying one?', a: 'Renting a UPS can be useful for temporary projects, emergency requirements, equipment replacement, facility expansion, events or situations where backup power is needed for a limited period.' },
  { q: 'Which UPS can I rent?', a: 'Depending on availability and application, rental options can include online UPS, single-phase UPS, three-phase UPS and industrial UPS systems.' },
  { q: 'Can I get an online UPS on rent?', a: 'Yes. Online UPS on rent can be considered for applications requiring reliable power protection, such as data centers, servers, offices, healthcare facilities and other critical infrastructure.' },
  { q: 'How do I choose the right UPS capacity?', a: 'UPS capacity depends on your connected load, electrical configuration, equipment requirements and required battery backup time. A proper load assessment is recommended before selecting a UPS.' },
  { q: 'Can I get UPS on hire for a short-term requirement?', a: 'Yes. UPS on hire can be suitable for temporary projects, events, maintenance periods, equipment replacement and other short-term requirements. The available rental duration depends on the equipment and rental agreement.' },
  { q: 'Is UPS installation included with the rental?', a: 'Installation depends on the selected rental package and system requirements. Confirm the installation, commissioning and technical support scope before finalizing the rental agreement.' },
  { q: 'Do you provide UPS rental services in Chennai?', a: 'Yes. Power Consilium can provide UPS rental services in Chennai, subject to equipment availability and the specific service requirements of the customer.' },
  { q: 'Do you provide UPS rental in Hyderabad?', a: 'Yes. UPS rental in Hyderabad can be arranged based on the required UPS type, capacity, application and rental duration, subject to availability.' },
  { q: 'What is the difference between UPS rental and purchasing a UPS?', a: 'With rental, the business uses the UPS for an agreed period without purchasing the equipment. This can be useful for temporary or changing requirements, while purchasing may be more suitable for long-term applications with stable power requirements.' },
];

function UpsRentPage() {
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveFaq(0);
    const reveals = document.querySelectorAll('.rent-reveal');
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
    <div className="rent-page">
      {/* Hero */}
      <section className="rent-hero">
        <div className="container">
          <div className="rent-hero-grid">
            <div>
              <span className="section-label">UPS Rental Services</span>
              <h1>UPS on Rent for Reliable Power Backup</h1>
              <p className="rent-hero-desc">
                Get reliable <strong>UPS on rent</strong> for temporary, project-based and critical power requirements. Choose from online and industrial UPS systems with suitable capacity, battery backup, installation and technical support across India.
              </p>
              <div className="rent-hero-usps">
                {heroUsps.map((u) => (
                  <div className="rent-usp-item" key={u.text}>
                    <div className="rent-usp-icon">
                      <u.icon size={16} />
                    </div>
                    <div>
                      <strong>{u.text}</strong>
                      <span>{u.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rent-hero-buttons">
                <a href="#contact" className="rent-btn-primary">Get a UPS Rental Quote</a>
              </div>
            </div>
            <div className="rent-hero-image-wrap">
              <img src="/images/service-rental.jpg" alt="UPS on Rent" className="rent-hero-image" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="rent-about">
        <div className="container">
          <span className="section-label">About the Service</span>
          <div className="rent-about-grid">
            <div className="rent-about-content rent-reveal from-left">
              <h2>Reliable UPS Rental Solutions Across India</h2>
              <p>
                When purchasing a new UPS is not practical for a temporary or
                changing requirement, UPS rental provides a flexible alternative.
                Businesses can access the required backup capacity for a defined
                rental period without making the full upfront investment.
              </p>
              <p>
                Power Consilium provides a complete range of UPS systems
                available for short-term and long-term rental. From small office
                setups to large data centres and industrial plants, we offer
                scalable power backup solutions tailored to your exact
                requirements.
              </p>
              <p>
                Whether you need a single unit for a weekend event or an entire
                fleet for a construction site, our team will assess your load
                requirements, recommend the right UPS, and deliver it to your
                location — ready to plug in and operate.
              </p>
            </div>
            <div className="rent-about-image-wrap rent-reveal from-right">
              <img
                src="/images/service-inspection.jpg"
                alt="UPS rental inspection"
                className="rent-about-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* When Should You Consider */}
      <section className="rent-when">
        <div className="container">
          <div className="rent-when-grid">
            <div className="rent-when-image-wrap rent-reveal from-left">
              <img
                src="/images/service-upgrade.jpg"
                alt="UPS on rent deployment"
                className="rent-when-image"
              />
            </div>
            <div className="rent-when-content rent-reveal from-right">
              <span className="section-label">What It Offers</span>
              <h2>When Should You Consider UPS on Rent?</h2>
              <p>
                A rental UPS can be useful when you need reliable power backup
                without the commitment of ownership.
              </p>
              <ul className="rent-when-list">
                {whenToRent.map((item) => (
                  <li key={item}>
                    <div className="rent-check-icon">
                      <CheckCircle size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="rent-included">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">What&apos;s Included</span>
            <h2>What&apos;s Included in Our UPS Rental Services?</h2>
            <p className="section-subtitle">A reliable rental service should provide more than just the UPS equipment. Depending on the rental plan and system requirements, Power Consilium can support the equipment selection, installation and technical requirements associated with the rental.</p>
          </div>
          <div className="rent-included-grid">
            {includedFeatures.map((f) => (
              <div className="rent-included-card rent-reveal" key={f.title}>
                <div className="rent-included-icon">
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
      <section className="rent-types">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">UPS Types</span>
            <h2>Types of UPS Systems Available on Rent</h2>
            <p className="section-subtitle">The right rental UPS depends on your connected load, electrical configuration, application and required backup duration.</p>
          </div>
          <div className="rent-types-grid">
            {upsTypes.map((t) => (
              <div className="rent-type-card rent-reveal" key={t.title}>
                <div className="rent-type-icon">
                  <t.icon size={28} />
                </div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="rent-applications">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Applications</span>
            <h2>UPS Rental Solutions for Different Business Applications</h2>
          </div>
          <div className="rent-applications-grid">
            {applications.map((a) => (
              <div className="rent-application-card rent-reveal" key={a.title}>
                <div className="rent-application-icon">
                  <a.icon size={26} />
                </div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="rent-why">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Why Choose Us</span>
            <h2>Why Choose Power Consilium for UPS Rental?</h2>
            <p className="section-subtitle">Choosing the right UPS rental service provider is important when your business depends on reliable power backup. Beyond equipment availability, you need the right capacity, installation support and technical assistance.</p>
          </div>
          <div className="rent-why-grid">
            {whyChoose.map((w) => (
              <div className="rent-why-card rent-reveal" key={w.title}>
                <div className="rent-why-icon">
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
      <section className="rent-coverage">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">PAN India Coverage</span>
            <h2>PAN India UPS Rental Services</h2>
            <p className="section-subtitle">Power Consilium provides UPS rental services across India, supporting businesses with flexible power backup solutions for temporary, project-based and critical power requirements.</p>
          </div>
          <div className="rent-coverage-grid">
            {coverage.map((c) => (
              <div className="rent-coverage-card rent-reveal" key={c.region}>
                <div className="rent-coverage-region">
                  <MapPin size={18} />
                  <h3>{c.region}</h3>
                </div>
                <p>{c.cities}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="rent-process">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Service Process</span>
            <h2>How Our UPS Rental Service Works</h2>
          </div>
          <div className="rent-process-timeline">
            {serviceProcess.map((s, i) => (
              <div className="rent-process-step rent-reveal" key={s.num}>
                <div className="rent-process-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {i < serviceProcess.length - 1 && <div className="rent-process-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="rent-faq">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">FAQ</span>
            <h2>Frequently Asked Questions About UPS on Rent</h2>
          </div>
          <div className="rent-faq-grid">
            <div className="rent-accordion rent-reveal">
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
      <section className="rent-cta">
        <div className="container">
          <div className="rent-cta-inner rent-reveal">
            <h2>Need UPS on Rent?</h2>
            <p>Get the right UPS rental solution for your power backup requirements.</p>
            <a href="#contact" className="rent-btn-cta">
              Talk to Our UPS Rental Experts
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default UpsRentPage;
