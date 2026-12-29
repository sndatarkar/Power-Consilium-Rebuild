import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Phone,
  Wrench,
  CheckCircle,
  Battery,
  FileText,
  MapPin,
  Users,
  Clock,
  Zap,
  Settings,
  ChevronDown,
  ArrowRight,
  Calendar,
  Building,
  Server,
  RefreshCw,
  Search,
  ClipboardList,
  Layers,
  Timer,
  Factory,
  Database,
  Package,
  Truck,
  BadgeCheck,
  Gauge,
} from 'lucide-react';
import './UpsRentPage.css';
import './BatteryRentPage.css';

const heroUsps = [
  { icon: Gauge, text: 'Battery Capacity Assessment', desc: 'Sizing based on connected load and required backup time.' },
  { icon: Battery, text: 'Inverter & UPS Compatibility', desc: 'Checks for voltage, Ah capacity and charging requirements.' },
  { icon: Package, text: 'Multiple Battery Brand Options', desc: 'Exide, Amaron, Luminous and APC options.' },
  { icon: Wrench, text: 'Technical & Installation Support', desc: 'Assistance aligned with the agreed rental scope.' },
];

const aboutParagraphs = [
  'Businesses may require temporary battery backup during equipment maintenance, battery replacement, infrastructure upgrades or unexpected power interruptions. Renting batteries can be an alternative to purchasing new battery units for requirements limited to a specific period.',
  'Power Consilium System helps businesses assess their backup requirements and identify suitable rental arrangements based on the existing inverter or UPS system, connected electrical load and expected backup duration.',
  'Whether you need an inverter battery on rent for a temporary setup or additional battery backup for a commercial or industrial installation, selecting a compatible configuration is essential.',
  'Battery voltage, Ah capacity, battery technology, charging requirements and the number of batteries must be evaluated before finalising a rental arrangement. A battery on rent can help businesses address temporary backup requirements without immediately investing in a new battery bank.',
  'The right arrangement depends on equipment compatibility, rental duration and product availability, and should be confirmed with the service team before the rental period begins.',
];

const offerChecklist = [
  'Commercial Battery Rental Requirements',
  'Industrial Battery Rental Requirements',
  'Inverter Battery Rental Assessment',
  'UPS Battery Backup Requirements',
  'Battery Capacity and Runtime Assessment',
  'Battery Voltage and Ah Evaluation',
  'Battery Configuration Planning',
  'Inverter and UPS Compatibility Assessment',
  'Multiple Battery Brand Options',
  'Temporary Power Backup Planning',
  'Technical Assistance',
  'Installation Support, Where Agreed',
];

const includedFeatures = [
  {
    icon: ClipboardList,
    title: 'Battery Requirement Assessment',
    desc: 'We review the inverter or UPS specifications, existing battery configuration, connected load and expected backup time to determine the required voltage, Ah capacity and number of batteries.',
  },
  {
    icon: Building,
    title: 'Commercial & Industrial Battery Rental',
    desc: 'Commercial and industrial applications may require different battery capacities depending on the equipment being supported. The intended application and existing backup arrangement are evaluated before suggesting a configuration.',
  },
  {
    icon: Battery,
    title: 'UPS Battery Rental Requirements',
    desc: 'Temporary battery backup may be required during UPS maintenance, battery replacement or infrastructure upgrades. The battery bank must suit the UPS model, charging system and manufacturer specifications.',
  },
  {
    icon: Timer,
    title: 'Battery Capacity & Backup Planning',
    desc: 'Battery capacity, generally measured in ampere-hours (Ah), influences backup performance. The required capacity depends on connected load, battery voltage, system efficiency and expected backup duration.',
  },
  {
    icon: BadgeCheck,
    title: 'Battery Compatibility Assessment',
    desc: 'Not every battery is compatible with every inverter or UPS. Voltage, capacity, battery technology, charging requirements and configuration must match the equipment manufacturer specifications.',
  },
  {
    icon: RefreshCw,
    title: 'Temporary Backup Arrangements',
    desc: 'Rental battery backup can support equipment servicing, battery replacement, electrical infrastructure upgrades or temporary changes to an existing power backup arrangement.',
  },
  {
    icon: Wrench,
    title: 'Installation & Connection Support',
    desc: 'Depending on the agreed service scope, installation support can include battery arrangement, connection checks and verification of the configuration according to equipment specifications.',
  },
  {
    icon: Calendar,
    title: 'Rental Duration & Requirement Planning',
    desc: 'Before confirming an arrangement, businesses should review rental duration, availability, charges, delivery, installation support, maintenance responsibilities and return conditions.',
  },
];

const batteryTypes = [
  {
    icon: Battery,
    title: 'Tubular Batteries',
    desc: 'Tubular batteries are commonly used in inverter backup applications. They are designed for applications involving regular charging and discharging and are available in different capacity configurations.',
  },
  {
    icon: Battery,
    title: 'SMF Batteries',
    desc: 'Sealed Maintenance-Free (SMF) batteries are designed to operate without routine electrolyte refilling. They are used in selected UPS and backup power applications.',
  },
  {
    icon: Battery,
    title: 'VRLA Batteries',
    desc: 'Valve-Regulated Lead-Acid (VRLA) batteries are commonly used in UPS backup systems. They are available in different voltage and capacity configurations for commercial and industrial applications.',
  },
  {
    icon: Battery,
    title: 'Lithium-Ion Batteries',
    desc: 'Lithium-ion batteries are used in selected modern backup power systems. Their energy density, lifecycle characteristics and charging requirements differ from conventional lead-acid batteries. Compatibility with the inverter, charging system and battery management system must be verified.',
  },
];

const brands = [
  {
    icon: BadgeCheck,
    title: 'Exide UPS Batteries',
    desc: 'Exide UPS batteries are available for different power backup applications. Selecting a suitable model requires checking the UPS specifications, battery voltage, Ah capacity and required backup duration.',
  },
  {
    icon: BadgeCheck,
    title: 'Amaron UPS Batteries',
    desc: 'Amaron UPS batteries offer battery options for compatible backup power systems. The appropriate model and configuration depend on the equipment specifications and operating requirements.',
  },
  {
    icon: BadgeCheck,
    title: 'Luminous UPS Batteries',
    desc: 'Luminous UPS batteries are used in inverter and power backup applications. Battery selection should consider the inverter or UPS model, supported voltage and expected backup duration.',
  },
  {
    icon: BadgeCheck,
    title: 'APC UPS Batteries',
    desc: 'APC UPS batteries are used in compatible APC backup power systems. Selecting the correct battery requires checking the UPS model and its battery specifications to ensure proper compatibility.',
  },
];

const applications = [
  {
    icon: Building,
    title: 'Commercial Establishments',
    desc: 'Offices, commercial buildings and business facilities may require temporary battery backup to support computers, networking equipment, lighting and other essential electrical loads. The configuration should be selected according to the connected load and required backup duration.',
  },
  {
    icon: Factory,
    title: 'Industrial Facilities',
    desc: 'Industrial facilities may require backup support for control systems, automation equipment and essential electrical infrastructure during maintenance or temporary power arrangements. Battery capacity and configuration should be evaluated according to operating requirements.',
  },
  {
    icon: Database,
    title: 'Data Centres & IT Infrastructure',
    desc: 'Data centres and IT facilities depend on backup systems to support servers, networking equipment and critical infrastructure during power interruptions. Requirements should consider the UPS configuration, connected load and expected runtime.',
  },
  {
    icon: RefreshCw,
    title: 'Battery Replacement & Maintenance',
    desc: 'Businesses may need temporary backup arrangements while their existing battery bank is being inspected, replaced or serviced. The rental solution should be planned around existing equipment specifications and the expected maintenance period.',
  },
  {
    icon: Zap,
    title: 'Temporary Power Backup Requirements',
    desc: 'Temporary installations, infrastructure upgrades and project-based operations may require additional battery backup for a defined period. The arrangement should be assessed according to operating duration, load requirements and equipment compatibility.',
  },
];

const selectionSteps = [
  {
    num: '01',
    title: 'Check Inverter or UPS Specifications',
    desc: 'Identify the inverter or UPS brand, model, capacity and supported battery voltage. Refer to the manufacturer specifications before selecting a battery.',
  },
  {
    num: '02',
    title: 'Calculate the Required Battery Capacity',
    desc: 'Determine the required Ah capacity based on the connected load, backup duration, battery voltage and system efficiency.',
  },
  {
    num: '03',
    title: 'Define the Required Backup Duration',
    desc: 'Estimate how long the connected equipment needs to operate during a power interruption. This helps determine the required battery-bank capacity.',
  },
  {
    num: '04',
    title: 'Select the Appropriate Battery Technology',
    desc: 'Check which battery technologies are supported by your inverter or UPS. The charging system must be compatible with the selected battery.',
  },
  {
    num: '05',
    title: 'Evaluate Installation Conditions',
    desc: 'Consider available space, ventilation, operating temperature and electrical connections before arranging the battery installation.',
  },
  {
    num: '06',
    title: 'Decide the Rental Period',
    desc: 'Define whether the requirement is for a short-term maintenance period, temporary installation or a longer operational requirement.',
  },
  {
    num: '07',
    title: 'Confirm Rental Scope & Availability',
    desc: 'Discuss battery availability, rental charges, delivery, installation support, maintenance responsibilities and return conditions before confirming the arrangement.',
  },
];

const processSteps = [
  { num: '01', title: 'Requirement Assessment', desc: 'We understand your inverter or UPS model, system capacity, existing battery configuration, connected load and required backup duration.' },
  { num: '02', title: 'Existing System Evaluation', desc: 'The existing battery arrangement and equipment specifications are reviewed to understand the rental requirement.' },
  { num: '03', title: 'Battery Compatibility Assessment', desc: 'Suitable battery configurations are evaluated based on voltage, Ah capacity, battery technology and charging compatibility.' },
  { num: '04', title: 'Rental Quotation', desc: 'The rental period, product availability, charges and agreed service scope are reviewed before preparing the quotation.' },
  { num: '05', title: 'Installation Planning', desc: 'Where included in the agreed scope, battery arrangement, installation requirements and connection checks are planned according to equipment specifications.' },
  { num: '06', title: 'Handover & Verification', desc: 'Relevant checks are performed according to the agreed service scope to verify the battery configuration and its compatibility with the backup system.' },
];

const whyChoose = [
  {
    icon: Search,
    title: 'Requirement-Based Assessment',
    desc: 'Battery requirements are evaluated according to the equipment specifications, connected load and required backup duration.',
  },
  {
    icon: Package,
    title: 'Multiple Battery Brand Options',
    desc: 'Power Consilium provides UPS battery solutions from Exide, Amaron, Luminous and APC. Suitable options are evaluated according to system compatibility and capacity requirements.',
  },
  {
    icon: Shield,
    title: 'UPS & Power Backup Expertise',
    desc: 'Power Consilium works with UPS and power backup systems across commercial and industrial applications.',
  },
  {
    icon: Building,
    title: 'Commercial & Industrial Applications',
    desc: 'Battery requirements can be evaluated for business facilities, industrial installations and critical power infrastructure.',
  },
  {
    icon: Wrench,
    title: 'Integrated UPS Support',
    desc: 'Businesses can explore related services such as UPS installation and commissioning, depending on their project requirements.',
  },
  {
    icon: Battery,
    title: 'Battery Supply & Replacement Support',
    desc: 'Businesses that need to purchase rather than rent batteries can explore Power Consilium battery supply and replacement service.',
  },
  {
    icon: MapPin,
    title: 'PAN India UPS Service Support',
    desc: 'Power Consilium provides UPS-related supply and service support across major business locations in India, subject to service availability.',
  },
];

const relatedServices = [
  {
    icon: Battery,
    title: 'Supply of Online UPS',
    desc: 'Businesses requiring a complete backup arrangement can explore online UPS supply solutions, with system selection based on load requirements and application needs.',
    link: '/services/supply-of-online-ups',
  },
  {
    icon: Zap,
    title: 'Supply of UPS on Rent',
    desc: 'For temporary power backup through a complete UPS system, UPS rental services may also be considered, subject to equipment availability and rental requirements.',
    link: '/services/supply-of-ups-on-rent',
  },
  {
    icon: Settings,
    title: 'Pan India UPS AMC Services',
    desc: 'Businesses looking for scheduled preventive maintenance can explore PAN India UPS AMC services to support the ongoing maintenance of their backup systems.',
    link: '/services/pan-india-ups-amc',
  },
];

const faqs = [
  {
    q: 'Can I get a battery on rent for my inverter?',
    a: 'Battery rental requirements depend on the inverter voltage, charging specifications, battery configuration and required backup duration. The equipment specifications should be checked before confirming compatibility and availability.',
  },
  {
    q: 'Are Exide and Amaron batteries available?',
    a: 'Power Consilium provides UPS battery options from Exide and Amaron, along with Luminous and APC. Specific models and capacities should be confirmed according to the application and current availability.',
  },
  {
    q: 'Can I rent a battery for a commercial or industrial UPS?',
    a: 'Commercial and industrial UPS battery requirements can be evaluated according to the connected load, required backup time and existing battery configuration. Compatibility and rental availability should be confirmed for the specific application.',
  },
  {
    q: 'What information is required to rent a battery?',
    a: 'You should ideally provide the inverter or UPS brand and model, equipment capacity, existing battery voltage, battery Ah rating, number of batteries currently installed, required backup duration, connected load or application, installation location and expected rental period.',
  },
  {
    q: 'How is the required battery capacity calculated?',
    a: 'Battery capacity depends on the connected load, required backup time, system voltage, inverter efficiency and battery characteristics. A technical assessment helps determine the appropriate configuration.',
  },
  {
    q: 'Can I rent a battery while my existing battery is being replaced?',
    a: 'Temporary battery backup may be considered during battery replacement or maintenance. The rental battery must be compatible with the existing inverter or UPS system, and availability should be confirmed.',
  },
  {
    q: 'What is the difference between renting a battery and renting a UPS?',
    a: 'Battery rental involves arranging battery components for a compatible existing inverter or UPS system. UPS rental involves renting the complete UPS equipment and its associated backup arrangement.',
  },
  {
    q: 'What is the rental duration for a battery?',
    a: 'The rental period depends on the business requirement and available rental terms. Confirm the minimum rental period, extension conditions and return arrangements before booking.',
  },
  {
    q: 'Does battery rental include installation?',
    a: 'Installation, transportation, maintenance and technical support depend on the agreed rental scope. These inclusions should be confirmed in the quotation.',
  },
  {
    q: 'Is battery rental suitable for data centres?',
    a: 'Battery rental requirements for data centres need careful technical evaluation because backup systems support critical IT infrastructure. UPS specifications, battery-bank configuration, runtime and compatibility should be assessed before finalising a solution.',
  },
];

function BatteryRentPage() {
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveFaq(0);

    document.title = 'Battery Rental Services for Inverter & UPS Systems in India';
    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta ? meta.getAttribute('content') : null;
    if (meta) {
      meta.setAttribute(
        'content',
        'Explore battery rental solutions for commercial and industrial inverter and UPS backup requirements. Compare Exide, Amaron, Luminous and APC battery options.'
      );
    }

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

    return () => {
      observer.disconnect();
      document.title = 'Power Consilium System | UPS Solutions & AMC Services Pan India';
      if (meta && previousDescription !== null) {
        meta.setAttribute('content', previousDescription);
      }
    };
  }, []);

  return (
    <div className="rent-page battery-rent-page">
      {/* Hero */}
      <section className="rent-hero">
        <div className="container">
          <div className="rent-hero-grid">
            <div>
              <span className="section-label">Battery Rental Services</span>
              <h1>Battery on Rent for Commercial and Industrial Power Backup Across India</h1>
              <p className="rent-hero-desc">
                Get flexible <strong>battery rental solutions</strong> for temporary and backup power
                requirements. Power Consilium System helps businesses evaluate suitable battery
                configurations based on inverter or UPS specifications, connected load, required
                backup duration and application requirements. Whether you need a battery on rent for
                a short-term requirement or an inverter battery on rent for a temporary setup, the
                right configuration depends on equipment compatibility, load and backup duration.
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
                <a href="#contact" className="rent-btn-primary">Enquire About Battery Rental</a>
              </div>
            </div>
            <div className="rent-hero-image-wrap">
              <img
                src="/images/battery-on-rent-service.jpg"
                alt="Battery on Rent for inverter and UPS systems"
                className="rent-hero-image"
              />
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
              <h2>Commercial and Industrial Battery Rental Solutions Across India</h2>
              {aboutParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="rent-about-image-wrap rent-reveal from-right">
              <img
                src="/images/ups-battery-supply-about.jpg"
                alt="Battery bank assessment for rental backup"
                className="rent-about-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What It Offers */}
      <section className="rent-when">
        <div className="container">
          <div className="rent-when-grid">
            <div className="rent-when-image-wrap rent-reveal from-left">
              <img
                src="/images/service-battery.jpg"
                alt="Battery rental service for inverter and UPS backup"
                className="rent-when-image"
              />
            </div>
            <div className="rent-when-content rent-reveal from-right">
              <span className="section-label">What It Offers</span>
              <h2>What Our Battery Rental Service Covers</h2>
              <ul className="rent-when-list">
                {offerChecklist.map((item) => (
                  <li key={item}>
                    <div className="rent-check-icon">
                      <CheckCircle size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="battery-rental-note">
                Rental availability, battery types and service inclusions depend on equipment
                compatibility and project requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="rent-included">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">What&apos;s Included</span>
            <h2>What&apos;s Included in Our Battery Rental Services?</h2>
            <p className="section-subtitle">
              Our battery rental approach considers the specifications of your existing backup
              system, connected electrical load and required operating duration.
            </p>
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

      {/* Battery Types */}
      <section className="rent-types">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Battery Types</span>
            <h2>Types of Batteries Used in Inverter and UPS Applications</h2>
            <p className="section-subtitle">
              Battery selection depends on the inverter or UPS model, application, required backup
              duration and operating conditions. The following are common battery technologies used
              in backup power systems; actual rental availability should be confirmed before
              selection.
            </p>
          </div>
          <div className="rent-types-grid battery-types-grid">
            {batteryTypes.map((t) => (
              <div className="rent-type-card rent-reveal" key={t.title}>
                <div className="rent-type-icon">
                  <t.icon size={28} />
                </div>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>
          <p className="battery-rental-note battery-rental-note--center">
            These are general battery technology categories, not confirmation that every type is
            available for rental from Power Consilium. Confirm the actual rental inventory before
            relying on specific availability.
          </p>
        </div>
      </section>

      {/* Brands */}
      <section className="rent-included battery-brands-section">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Battery Brands</span>
            <h2>UPS Battery Brands Provided by Power Consilium</h2>
            <p className="section-subtitle">
              Power Consilium provides UPS battery solutions from established brands to support
              different power backup requirements. The suitable battery depends on the UPS or
              inverter model, required capacity, voltage configuration and application.
            </p>
          </div>
          <div className="rent-included-grid battery-brands-grid">
            {brands.map((b) => (
              <div className="rent-included-card rent-reveal" key={b.title}>
                <div className="rent-included-icon">
                  <b.icon size={26} />
                </div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
          <p className="battery-rental-note battery-rental-note--center">
            Power Consilium provides battery options from Exide, Amaron, Luminous and APC. Specific
            models, capacities and rental availability should be confirmed according to the project
            requirement and current inventory.
          </p>
        </div>
      </section>

      {/* Applications */}
      <section className="rent-applications">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Applications</span>
            <h2>Battery Rental Solutions for Different Commercial and Industrial Applications</h2>
          </div>
          <div className="rent-applications-grid battery-applications-grid">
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

      {/* Selection */}
      <section className="battery-selection">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Battery Selection</span>
            <h2>How to Choose the Right Battery for Rental</h2>
            <p className="section-subtitle">
              Selecting a suitable battery arrangement requires understanding the electrical and
              operational requirements of your existing backup system. Whether you need an inverter
              battery on rent for a temporary setup or a battery on rent for a larger backup system,
              the selection process should begin with the existing equipment specifications.
            </p>
          </div>
          <div className="battery-selection-grid">
            {selectionSteps.map((s) => (
              <div className="battery-selection-card rent-reveal" key={s.num}>
                <div className="battery-selection-num">{s.num}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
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
            <h2>How Our Battery Rental Process Works</h2>
          </div>
          <div className="rent-process-timeline battery-process-timeline">
            {processSteps.map((s) => (
              <div className="rent-process-step rent-reveal" key={s.num}>
                <div className="rent-process-num">{s.num}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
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
            <h2>Why Businesses Choose Power Consilium for Battery Backup Requirements</h2>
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

      {/* Related Services */}
      <section className="rent-coverage">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Related Services</span>
            <h2>Complete UPS and Power Backup Support</h2>
            <p className="section-subtitle">
              Battery backup is an important part of an overall UPS installation. Explore related
              services based on your project and maintenance requirements.
            </p>
          </div>
          <div className="battery-related-grid">
            {relatedServices.map((r) => (
              <Link to={r.link} className="battery-related-card rent-reveal" key={r.title}>
                <div className="rent-application-icon">
                  <r.icon size={24} />
                </div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <span className="battery-related-link">
                  Learn More <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="rent-faq">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">FAQ</span>
            <h2>Frequently Asked Questions About Battery Rental</h2>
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
            <h2>Need Temporary Battery Backup for Your Business?</h2>
            <p>
              Whether you require temporary backup during maintenance, battery replacement or an
              infrastructure upgrade, selecting a compatible battery configuration is essential.
              Contact Power Consilium System with your inverter or UPS specifications, required
              backup duration, installation location and expected rental period.
            </p>
            <a href="#contact" className="rent-btn-cta">
              Discuss Your Battery Rental Requirement
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BatteryRentPage;
