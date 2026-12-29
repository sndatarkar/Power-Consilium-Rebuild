import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getServiceById } from '../data/services';
import './ServicePage.css';

const detailImages = {
  'ups-installation': ['/images/service-installation.jpg', '/images/service-upgrade.jpg', '/images/service-inspection.jpg', '/images/products/online-ups.jpg'],
  'ups-battery-supply-replacement': ['/images/ups-battery-supply-about.jpg', '/images/ups-battery-supply-battery.jpg', '/images/service-battery.jpg', '/images/products/tubular-battery.jpg', '/images/products/battery.jpg', '/images/products/exide-smf-battery.jpg', '/images/products/battery-rack.jpg'],
  'battery-supply-replacement': ['/images/battery-supply-replacement-about.jpg', '/images/battery-supply-replacement-battery.jpg', '/images/service-battery.jpg', '/images/products/smf-battery.jpg', '/images/products/tubular-battery.jpg', '/images/products/exide-smf-battery.jpg'],
  'supply-of-online-ups': ['/images/products/online-ups.jpg', '/images/service-upgrade.jpg', '/images/products/modular-ups.jpg', '/images/products/industrial-ups.jpg'],
};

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

const batteryServiceIncluded = [
  { title: 'UPS Battery Requirement Assessment', desc: 'Before recommending a replacement, we assess the existing UPS system, battery configuration, connected load and required backup duration to identify suitable battery options.' },
  { title: 'UPS Battery Supply', desc: 'The right UPS battery depends on voltage, Ah capacity, battery technology, physical dimensions and compatibility with the existing UPS system.' },
  { title: 'UPS Battery Replacement', desc: 'Battery replacement involves evaluating the existing battery arrangement and identifying appropriate replacements to maintain required backup performance.' },
  { title: 'Battery Health Assessment', desc: 'Battery inspection and health assessment help identify ageing, abnormal readings and potential performance issues.' },
  { title: 'Battery Bank Planning', desc: 'For commercial and industrial applications, battery bank sizing accounts for UPS configuration, connected load, required backup duration and system specifications.' },
  { title: 'Battery Installation and Connection Checks', desc: 'Installation support includes checking battery configuration, connections and compatibility with the UPS system.' },
  { title: 'Battery Performance Verification', desc: 'After replacement, checks confirm that the battery arrangement is compatible with the UPS and operates according to system specifications.' },
];

const batteryTypes = [
  { title: 'SMF Batteries', desc: 'Sealed Maintenance-Free (SMF) batteries are commonly used in smaller and medium-sized UPS systems. They operate without routine electrolyte refilling and are available in different voltage and capacity ratings.' },
  { title: 'VRLA Batteries', desc: 'Valve-Regulated Lead-Acid (VRLA) batteries are used in many UPS applications. They are sealed battery systems designed for backup power applications and are available in different configurations.' },
  { title: 'Lithium-Ion Batteries', desc: 'Lithium-ion batteries are used in certain modern UPS installations. They can offer higher energy density and different lifecycle characteristics compared with conventional lead-acid batteries.' },
  { title: 'Industrial UPS Battery Banks', desc: 'Industrial and large commercial UPS systems may require multiple batteries connected in specific series and parallel configurations. Correct battery-bank sizing and installation are essential for meeting the required backup duration.' },
];

const batteryApplications = [
  { title: 'Data Centre UPS Batteries', desc: 'Data centres depend on reliable backup power to support servers, networking equipment, storage infrastructure and critical IT operations.' },
  { title: 'Industrial UPS Batteries', desc: 'Industrial facilities use UPS systems to support automation, control systems, machinery and other critical electrical equipment.' },
  { title: 'Commercial UPS Batteries', desc: 'Offices, commercial buildings and business facilities use UPS systems to support computers, communication systems, networking equipment and other essential operations.' },
  { title: 'IT and Networking UPS Batteries', desc: 'IT infrastructure depends on backup power to reduce unexpected equipment shutdowns and support operational continuity.' },
];

const batterySelectionFactors = [
  { num: '1', title: 'UPS Compatibility', desc: 'Check the UPS make, model, battery voltage and supported battery technology before selecting a replacement.' },
  { num: '2', title: 'Battery Voltage', desc: 'The replacement battery must match the voltage requirements of the UPS system and its existing battery configuration.' },
  { num: '3', title: 'Ah Capacity', desc: 'Ampere-hour (Ah) capacity indicates the battery\'s rated capacity under specified conditions. The appropriate rating depends on the required backup duration and UPS design.' },
  { num: '4', title: 'Backup Time Requirement', desc: 'Determine how long the connected equipment needs to operate during a power interruption. This helps establish the battery-bank requirements.' },
  { num: '5', title: 'Battery Technology', desc: 'Consider whether the UPS supports SMF, VRLA, lithium-ion or another specified battery technology.' },
  { num: '6', title: 'Operating Environment', desc: 'Temperature, ventilation, installation space and operating conditions can influence battery performance and service life.' },
  { num: '7', title: 'Installation and Maintenance', desc: 'Correct installation, connection checks and periodic battery assessment help support safe and reliable operation.' },
];

const batteryWarningSigns = [
  'Reduced Backup Duration: The UPS provides less backup time than it previously did under similar load conditions.',
  'Frequent Battery Alarms: Repeated battery warnings may indicate battery deterioration or charging issues.',
  'Unexpected UPS Shutdowns: The UPS shuts down sooner than expected during power interruptions.',
  'Battery Swelling or Leakage: Visible physical damage requires prompt attention from qualified personnel.',
  'Charging Problems: The battery may not charge or maintain its expected charge level.',
  'Ageing Batteries: Batteries approaching or exceeding their manufacturer\'s recommended service life should be assessed.',
];

const batteryServiceProcess = [
  { num: '01', title: 'Requirement Assessment', desc: 'We understand your UPS make, model, capacity, existing battery configuration and required backup duration.' },
  { num: '02', title: 'Battery Inspection', desc: 'The existing battery arrangement is assessed to identify its condition, specifications and replacement requirements.' },
  { num: '03', title: 'Battery Selection', desc: 'Suitable battery options are identified based on UPS compatibility, capacity, technology and operating requirements.' },
  { num: '04', title: 'Supply and Replacement Planning', desc: 'Battery supply and replacement requirements are reviewed according to the agreed scope of work.' },
  { num: '05', title: 'Installation and Connection Checks', desc: 'The replacement process includes appropriate installation and connection checks, where included in the service agreement.' },
  { num: '06', title: 'Performance Verification', desc: 'Relevant system checks help confirm battery compatibility and operational performance after replacement.' },
];

const batteryWhyChoose = [
  { title: 'Requirement-Based Battery Selection', desc: 'Battery recommendations are based on UPS specifications, connected load and backup duration requirements.' },
  { title: 'Multi-Brand UPS Expertise', desc: 'Support for UPS systems across major brands, subject to model and service requirements.' },
  { title: 'Commercial and Industrial Applications', desc: 'Battery service support for business facilities, industrial installations and critical power infrastructure.' },
  { title: 'Battery Health Assessment', desc: 'Battery condition checks help identify deterioration and replacement requirements.' },
  { title: 'Technical Assistance', desc: 'Technical guidance helps businesses understand battery compatibility, sizing and replacement considerations.' },
  { title: 'PAN India Service Network', desc: 'Service support across major cities and business locations in India, subject to service availability.' },
];

const batteryRelatedServices = [
  { title: 'UPS AMC Services', desc: 'Regular preventive maintenance helps identify battery-related issues and inspect charging systems.' },
  { title: 'UPS Battery Supply and Replacement', desc: 'Battery supply, replacement and installation services for commercial and industrial UPS systems.' },
];

const bsrIncluded = [
	{ title: 'Battery Requirement Assessment', desc: 'Before selecting a battery, we review the inverter or UPS specifications, existing battery configuration, connected load and expected backup time. This helps determine the required battery voltage, Ah capacity, number of batteries and suitable battery technology.' },
	{ title: 'Commercial and Industrial Battery Supply', desc: 'Commercial and industrial applications may require different battery capacities and configurations depending on the equipment being supported. We help evaluate battery requirements for business power backup applications, subject to product availability and system compatibility.' },
	{ title: 'Battery Capacity and Backup Planning', desc: 'Battery capacity is an important factor in determining backup performance. The required capacity depends on the connected load, inverter efficiency, battery voltage and expected backup duration. A properly planned battery bank helps avoid insufficient backup capacity and unsuitable battery configurations.' },
	{ title: 'Battery Replacement', desc: 'Over time, battery performance can deteriorate due to ageing, operating temperature and repeated charging and discharging. Reduced backup duration, charging issues and battery-related alarms may indicate that replacement is required. Battery assessment helps determine whether the existing battery can continue operating or needs replacement.' },
	{ title: 'Battery Compatibility Assessment', desc: 'Not every battery is compatible with every inverter or UPS system. Battery voltage, technology, capacity, charging requirements and configuration must match the manufacturer\'s specifications. Compatibility assessment helps identify appropriate replacement options.' },
	{ title: 'Battery Installation Support', desc: 'Correct battery installation and electrical connections are essential for safe and reliable operation. Depending on the agreed service scope, installation support can include battery arrangement, connection checks and verification of the configuration.' },
	{ title: 'Battery Performance Verification', desc: 'After replacement or installation, relevant checks help verify the battery arrangement and its compatibility with the connected backup system.' },
];

const bsrBatteryTypes = [
	{ title: 'Tubular Batteries', desc: 'Tubular batteries are commonly used in inverter backup applications. Their design makes them suitable for applications involving regular charging and discharging. They are available in different capacities, depending on the battery model and manufacturer.' },
	{ title: 'SMF Batteries', desc: 'Sealed Maintenance-Free batteries are designed to operate without routine electrolyte refilling. They are used in selected UPS and backup power applications.' },
	{ title: 'VRLA Batteries', desc: 'Valve-Regulated Lead-Acid batteries are widely used in UPS backup systems. They are available in different voltage and capacity configurations for commercial and industrial applications.' },
	{ title: 'Lithium-Ion Batteries', desc: 'Lithium-ion batteries are used in selected modern backup power systems. They can offer higher energy density and different lifecycle characteristics compared with conventional lead-acid batteries. Their compatibility with the inverter, charging system and battery management system must be verified.' },
];

const bsrApplications = [
	{ title: 'Battery Supply for Commercial Establishments', desc: 'Offices, commercial buildings and business facilities use backup systems to support computers, networking equipment, lighting and other essential electrical loads. The battery configuration should be selected according to the connected load and required backup time.' },
	{ title: 'Industrial Battery Supply', desc: 'Industrial facilities may require larger battery configurations to support control systems, automation equipment and critical electrical infrastructure. Battery capacity and configuration should be evaluated according to the operating requirements of the installation.' },
	{ title: 'Data Centre Battery Backup', desc: 'Data centres depend on battery backup systems to support servers, networking equipment and other critical IT infrastructure during power interruptions. Battery selection, capacity planning and replacement are important considerations for maintaining backup readiness.' },
	{ title: 'IT and Networking Infrastructure', desc: 'IT infrastructure may require reliable battery backup to reduce unexpected equipment shutdowns and operational interruptions. The appropriate battery arrangement depends on the UPS model, connected load and expected runtime.' },
	{ title: 'Online UPS Battery Systems', desc: 'Online UPS systems use battery banks to supply backup power when the main electricity supply fails. Power Consilium supplies online UPS systems from 1 kVA to 1000 kVA, with battery-bank requirements planned according to connected load and required backup duration.' },
];

const bsrSelectionFactors = [
	{ num: '1', title: 'Check Inverter Compatibility', desc: 'Check the inverter or UPS manufacturer\'s specifications for supported battery voltage, capacity and battery technology.' },
	{ num: '2', title: 'Calculate the Required Battery Capacity', desc: 'Battery capacity is generally expressed in ampere-hours (Ah). The appropriate capacity depends on the connected load, required backup duration and system efficiency.' },
	{ num: '3', title: 'Determine the Backup Duration', desc: 'Identify how long the connected equipment needs to operate during a power interruption. This helps determine the required battery-bank capacity.' },
	{ num: '4', title: 'Select the Appropriate Battery Technology', desc: 'Compare available battery technologies according to the application, maintenance requirements, operating environment and manufacturer\'s recommendations.' },
	{ num: '5', title: 'Check Charging Compatibility', desc: 'The inverter or UPS charging system must support the selected battery technology and configuration.' },
	{ num: '6', title: 'Consider Installation Conditions', desc: 'Battery room temperature, ventilation, physical space and electrical connections can influence battery performance and safety.' },
	{ num: '7', title: 'Evaluate Maintenance Requirements', desc: 'Different battery types have different maintenance requirements. Regular inspection and performance checks help identify deterioration and replacement needs.' },
];

const bsrServiceProcess = [
	{ num: '01', title: 'Requirement Assessment', desc: 'We understand your inverter or UPS model, capacity, battery configuration, connected load and required backup duration.' },
	{ num: '02', title: 'Existing Battery Evaluation', desc: 'The existing battery arrangement is reviewed to identify its specifications, condition and replacement requirements.' },
	{ num: '03', title: 'Battery Selection', desc: 'Suitable battery options are evaluated based on voltage, Ah capacity, technology, compatibility and operating requirements.' },
	{ num: '04', title: 'Quotation and Supply Planning', desc: 'Battery requirements, product options and service scope are reviewed before preparing the quotation.' },
	{ num: '05', title: 'Installation and Connection Checks', desc: 'Where included in the agreed service, battery installation and connection checks are carried out according to equipment specifications.' },
	{ num: '06', title: 'Performance Verification', desc: 'Relevant checks are performed to verify the battery configuration and its operation with the backup system.' },
];

const bsrWhyChoose = [
	{ title: 'Requirement-Based Battery Selection', desc: 'Battery recommendations are based on the equipment specifications, connected load and required backup duration.' },
	{ title: 'Multi-Brand UPS Expertise', desc: 'Power Consilium\'s existing UPS service portfolio covers major brands including APC, Vertiv, Eaton, Emerson, Numeric, Schneider and Delta. Specific battery compatibility is assessed according to the system.' },
	{ title: 'Commercial and Industrial Applications', desc: 'Battery requirements are evaluated for business facilities, industrial installations and critical power infrastructure.' },
	{ title: 'Integrated UPS Support', desc: 'Businesses can access related UPS services, including installation and commissioning, depending on their project requirements.' },
	{ title: 'Battery Assessment Support', desc: 'Battery condition and capacity assessment help identify potential replacement requirements.' },
	{ title: 'PAN India Service Network', desc: 'Power Consilium provides UPS-related supply and service support across major business locations in India, subject to service availability.' },
];

const bsrRelatedServices = [
	{ title: 'UPS AMC Services', desc: 'Regular inspection of battery health, charging systems and UPS components can help identify potential issues before they affect critical operations.' },
	{ title: 'UPS Battery Supply and Replacement', desc: 'Power Consilium has a dedicated UPS battery supply and replacement service.' },
];

function ServicePage() {
  const { serviceId } = useParams();
  const service = getServiceById(serviceId);
  const [activeFaq, setActiveFaq] = useState(0);

  const isBatteryService = serviceId === 'ups-battery-supply-replacement';
  const isBatterySupplyReplacement = serviceId === 'battery-supply-replacement';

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

  const altImages = detailImages[serviceId] || ['/images/service-repair.jpg', '/images/service-installation.jpg', '/images/service-inspection.jpg'];

  return (
    <div className="service-page">
      <div className="container" style={{ paddingTop: '1rem' }}>
        <Link to="/services" className="services-back-link">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}><path d="m15 18-6-6 6-6"/></svg>
          Back to Services
        </Link>
      </div>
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
                <a href="#contact" className="sp-btn-primary">{isBatteryService ? 'Get a UPS Battery Quote' : isBatterySupplyReplacement ? 'Get an Inverter Battery Quote' : 'Get a Quote'}</a>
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
              <h2>{isBatteryService ? 'Complete UPS Battery Supply and Replacement Solutions Across India' : isBatterySupplyReplacement ? 'Commercial and Industrial Inverter Battery Supply Solutions Across India' : `Complete ${service.title} Solutions Across India`}</h2>
              {isBatteryService ? (
                <>
                  <p>Power Consilium System provides UPS battery supply and replacement services to support the backup power requirements of commercial establishments, industrial facilities, IT infrastructure and data centres.</p>
                  <p>UPS batteries are a critical component of an uninterrupted power supply system. Their condition directly affects how long connected equipment can continue operating during a power interruption. Over time, battery capacity can deteriorate due to ageing, operating temperature, charging conditions and usage.</p>
                  <p>Our battery service approach focuses on understanding your UPS system, assessing battery requirements and identifying suitable replacement options based on system specifications and operational needs.</p>
                  <p>Our service support can include battery requirement assessment, battery supply, replacement assistance, installation coordination, battery health checks and performance verification, depending on the agreed scope.</p>
                  <p>Whether you need replacement batteries for an existing UPS or are planning a new battery bank for your backup power infrastructure, selecting the correct battery configuration is essential for reliable performance.</p>
                </>
              ) : isBatterySupplyReplacement ? (
                <>
                  <p>Power Consilium System supports businesses with battery supply and replacement requirements for inverter and UPS-based power backup systems.</p>
                  <p>A battery is one of the most important components of a backup power system. It stores electrical energy and supplies power to connected equipment when the main electricity supply is interrupted. Battery capacity, technology, configuration and condition directly influence the available backup duration.</p>
                  <p>Selecting the best inverter battery for a particular application requires more than comparing battery brands or prices. The battery must match the inverter's voltage and charging specifications, support the connected load and meet the required backup duration.</p>
                  <p>Our battery service approach focuses on understanding your existing power backup arrangement, evaluating battery requirements and identifying suitable options for the intended application.</p>
                  <p>Whether you are replacing an existing battery bank or planning a new backup installation, the right battery selection helps support reliable power availability.</p>
                </>
              ) : (
                <>
                  <p>Power Consilium System delivers end-to-end {service.title.toLowerCase()} designed to keep your critical power infrastructure running without interruption. Our certified engineers work across all major UPS brands including Schneider, EATON, VERTIV, Numeric, and more.</p>
                  <p>Every engagement includes detailed health check reports, genuine spare parts, battery performance assessments, and proactive recommendations to extend equipment life.</p>
                </>
              )}
            </div>
            <div className="reveal from-right">
              <img src={altImages[0]} alt={service.title} className="sp-about-image" />
            </div>
          </div>
        </div>
      </section>

      {/* What It Offers */}
      <section className="sp-offers">
        <div className="container">
          <div className="sp-offers-grid">
            <div className="reveal from-left">
              <img src={altImages[1]} alt={service.title} className="sp-offers-image" />
            </div>
            <div className="sp-offers-content reveal from-right">
              <span className="section-label">What It Offers</span>
              <h2>{isBatteryService ? 'Everything You Need Under One Battery Service' : isBatterySupplyReplacement ? 'What Our Inverter Battery Supply Service Covers' : 'Everything You Need Under One Service'}</h2>
              <div className="sp-checklist">
                {isBatteryService
                  ? ['UPS Battery Supply', 'UPS Battery Replacement', 'Battery Health Assessment', 'Battery Bank Planning', 'Battery Installation Support', 'Battery Performance Testing', 'Multi-Brand UPS Compatibility Assessment'].map((item) => (
                    <div className="sp-check-item" key={item}>
                      <div className="sp-check-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                      {item}
                    </div>
                  ))
                  : isBatterySupplyReplacement
                  ? ['Commercial Inverter Battery Supply', 'Industrial Battery Solutions', 'UPS Battery Supply', 'Battery Replacement Support', 'Battery Capacity Assessment', 'Battery Bank Planning', 'Battery Voltage and Ah Evaluation', 'Battery Compatibility Assessment', 'Battery Installation Support', 'Battery Performance Checks', 'Technical Assistance'].map((item) => (
                    <div className="sp-check-item" key={item}>
                      <div className="sp-check-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                      {item}
                    </div>
                  ))
                  : ['Preventive Maintenance', 'Card-Level Repair', 'Emergency Breakdown Support', 'Genuine Spare Parts', 'PAN India Service Network', 'Annual Health Checkups'].map((item) => (
                    <div className="sp-check-item" key={item}>
                      <div className="sp-check-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                      {item}
                    </div>
                  ))}
              </div>
              <a href="#contact" className="sp-btn-primary" style={{ marginTop: '1rem' }}>{isBatteryService ? 'Get a Free Battery Consultation' : isBatterySupplyReplacement ? 'Get a Free Battery Consultation' : 'Get a Free Consultation'}</a>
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
              <img src={altImages[2]} alt={service.title} className="sp-why-image" />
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

      {isBatteryService && (
        <>
          {/* What's Included */}
          <section className="sp-features">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">What&apos;s Included</span>
                <h2>What&apos;s Included in Our UPS Battery Supply and Replacement Services?</h2>
                <p className="section-subtitle">Our UPS battery service is designed to address battery requirements from initial assessment to replacement and performance checks.</p>
              </div>
              <div className="sp-features-grid">
                {batteryServiceIncluded.map((f) => (
                  <div className="sp-feature-card reveal" key={f.title}>
                    <div className="sp-feature-card-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths.check}/></svg>
                    </div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Battery Types */}
          <section className="sp-features" style={{ background: 'var(--background)' }}>
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Battery Types</span>
                <h2>UPS Battery Types for Different Power Backup Requirements</h2>
              </div>
              <div className="sp-features-grid">
                {batteryTypes.map((t) => (
                  <div className="sp-feature-card reveal" key={t.title}>
                    <div className="sp-feature-card-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths.battery}/></svg>
                    </div>
                    <h3>{t.title}</h3>
                    <p>{t.desc}</p>
                  </div>
                ))}
              </div>
              <div className="detail-warning" style={{ marginTop: '2rem' }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, marginRight: '0.5rem' }}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                <div>
                  <strong>Important:</strong>
                  <p>The battery type, voltage, capacity and configuration must be compatible with the UPS manufacturer&rsquo;s specifications.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Applications */}
          <section className="sp-offers">
            <div className="container">
              <div className="sp-offers-grid">
                <div className="reveal from-left">
                  <img src={altImages[5]} alt={service.title} className="sp-offers-image" />
                </div>
                <div className="sp-offers-content reveal from-right">
                  <span className="section-label">Applications</span>
                  <h2>UPS Battery Supply for Commercial and Industrial Applications</h2>
                  <div className="sp-checklist">
                    {batteryApplications.map((a) => (
                      <div className="sp-check-item" key={a.title}>
                        <div className="sp-check-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        </div>
                        {a.title}
                      </div>
                    ))}
                  </div>
                  <p>The stabilizer must be correctly sized and selected according to the equipment&rsquo;s electrical requirements.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Battery Selection */}
          <section className="sp-features">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Battery Selection</span>
                <h2>How to Choose the Right UPS Battery</h2>
              </div>
              <div className="sp-features-grid">
                {batterySelectionFactors.map((f) => (
                  <div className="sp-feature-card reveal" key={f.num}>
                    <div className="sp-feature-card-icon" style={{ background: 'var(--primary-light)' }}>
                      <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.25rem' }}>{f.num}</span>
                    </div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                ))}
              </div>
              <p>For businesses planning a new UPS installation or reviewing their existing backup infrastructure, a site inspection and load study can help assess connected loads, battery backup requirements and system sizing.</p>
            </div>
          </section>

          {/* Warning Signs */}
          <section className="sp-why">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Warning Signs</span>
                <h2>When Should You Replace Your UPS Batteries?</h2>
              </div>
              <div className="sp-why-grid">
                <div className="reveal from-left">
                  <img src={altImages[3]} alt={service.title} className="sp-why-image" />
                </div>
                <div className="sp-why-list reveal from-right">
                  {batteryWarningSigns.map((w) => (
                    <div className="sp-why-card" key={w}>
                      <div className="sp-why-card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                      </div>
                      <div>
                        <h3>{w.split(':')[0]}</h3>
                        <p>{w.split(': ')[1] || w}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Service Process */}
          <section className="sp-features">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Service Process</span>
                <h2>How Our UPS Battery Supply and Replacement Service Works</h2>
              </div>
              <div className="sp-features-grid">
                {batteryServiceProcess.map((s) => (
                  <div className="sp-feature-card reveal" key={s.num}>
                    <div className="sp-feature-card-icon" style={{ background: 'var(--secondary-light)' }}>
                      <span style={{ color: 'var(--secondary)', fontWeight: '700', fontSize: '1.25rem' }}>{s.num}</span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="sp-why">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Why Choose Us</span>
                <h2>Why Businesses Choose Power Consilium for UPS Battery Services</h2>
              </div>
              <div className="sp-why-grid">
                <div className="reveal from-left">
                  <img src={altImages[6]} alt={service.title} className="sp-why-image" />
                </div>
                <div className="sp-why-list reveal from-right">
                  {batteryWhyChoose.map((b) => (
                    <div className="sp-why-card" key={b.title}>
                      <div className="sp-why-card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths.shield}/></svg>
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

          {/* Related Services */}
          <section className="sp-features">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Related Services</span>
                <h2>Complete Power Backup and UPS Support</h2>
                <p className="section-subtitle">Battery performance is one part of overall UPS reliability. Regular UPS maintenance helps identify battery-related issues, inspect charging systems and assess the condition of critical UPS components.</p>
              </div>
              <div className="sp-features-grid">
                {batteryRelatedServices.map((r) => (
                  <div className="sp-feature-card reveal" key={r.title}>
                    <div className="sp-feature-card-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths.users}/></svg>
                    </div>
                    <h3>{r.title}</h3>
                    <p>{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="sp-why" style={{ padding: '60px 0' }}>
            <div className="container">
              <div className="sp-why-grid">
                <div className="reveal from-left">
                  <h2>Need UPS Battery Supply or Replacement?</h2>
                  <p>Choose the right battery solution for your UPS system with requirement-based assessment and technical support.</p>
                  <p>Power Consilium System supports businesses with UPS battery requirements, helping them evaluate battery specifications, replacement needs and backup power requirements.</p>
                  <a href="#contact" className="sp-btn-primary" style={{ display: 'inline-block', marginTop: '1.5rem' }}>Get a UPS Battery Supply and Replacement Quote</a>
                </div>
                <div className="reveal from-right">
                  <img src={altImages[4]} alt={service.title} className="sp-why-image" />
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      {isBatterySupplyReplacement && (
        <>
          {/* What's Included */}
          <section className="sp-features">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">What's Included</span>
                <h2>What's Included in Our Inverter Battery Supply Services?</h2>
              </div>
              <div className="sp-features-grid">
                {bsrIncluded.map((f) => (
                  <div className="sp-feature-card reveal" key={f.title}>
                    <div className="sp-feature-card-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths.check}/></svg>
                    </div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Battery Types */}
          <section className="sp-features" style={{ background: 'var(--background)' }}>
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Battery Types</span>
                <h2>Types of Batteries for Inverter and UPS Applications</h2>
              </div>
              <div className="sp-features-grid">
                {bsrBatteryTypes.map((t) => (
                  <div className="sp-feature-card reveal" key={t.title}>
                    <div className="sp-feature-card-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths.battery}/></svg>
                    </div>
                    <h3>{t.title}</h3>
                    <p>{t.desc}</p>
                  </div>
                ))}
              </div>
              <div className="detail-warning" style={{ marginTop: '2rem' }}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, marginRight: '0.5rem' }}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                <div>
                  <strong>Note:</strong>
                  <p>Battery availability and compatibility depend on the equipment specifications and product range. Confirm the actual battery technologies supplied by Power Consilium before publishing this section as a product-availability claim.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Applications */}
          <section className="sp-offers">
            <div className="container">
              <div className="sp-offers-grid">
                <div className="reveal from-left">
                  <img src={altImages[4]} alt={service.title} className="sp-offers-image" loading="eager" />
                </div>
                <div className="sp-offers-content reveal from-right">
                  <span className="section-label">Applications</span>
                  <h2>Battery Solutions for Different Commercial and Industrial Applications</h2>
                  <div className="sp-checklist">
                    {bsrApplications.map((a) => (
                      <div className="sp-check-item" key={a.title}>
                        <div className="sp-check-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        </div>
                        {a.title}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Battery Selection */}
          <section className="sp-features">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Battery Selection</span>
                <h2>How to Choose the Best Inverter Battery</h2>
              </div>
              <div className="sp-features-grid">
                {bsrSelectionFactors.map((f) => (
                  <div className="sp-feature-card reveal" key={f.num}>
                    <div className="sp-feature-card-icon" style={{ background: 'var(--primary-light)' }}>
                      <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.25rem' }}>{f.num}</span>
                    </div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                ))}
              </div>
              <p>For larger backup installations, a site inspection and load study can help assess the connected load, electrical infrastructure and battery backup requirements before selecting a suitable configuration.</p>
            </div>
          </section>

          {/* Service Process */}
          <section className="sp-features">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Service Process</span>
                <h2>How Our Inverter Battery Supply and Replacement Process Works</h2>
              </div>
              <div className="sp-features-grid">
                {bsrServiceProcess.map((s) => (
                  <div className="sp-feature-card reveal" key={s.num}>
                    <div className="sp-feature-card-icon" style={{ background: 'var(--secondary-light)' }}>
                      <span style={{ color: 'var(--secondary)', fontWeight: '700', fontSize: '1.25rem' }}>{s.num}</span>
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="sp-why">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Why Choose Us</span>
                <h2>Why Businesses Choose Power Consilium for Battery Supply</h2>
              </div>
              <div className="sp-why-grid">
                <div className="reveal from-left">
                  <img src={altImages[5]} alt={service.title} className="sp-why-image" loading="eager" />
                </div>
                <div className="sp-why-list reveal from-right">
                  {bsrWhyChoose.map((b) => (
                    <div className="sp-why-card" key={b.title}>
                      <div className="sp-why-card-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths.shield}/></svg>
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

          {/* Related Services */}
          <section className="sp-features">
            <div className="container">
              <div className="section-header reveal">
                <span className="section-label">Related Services</span>
                <h2>Complete UPS and Battery Backup Support</h2>
                <p className="section-subtitle">Battery performance is closely connected to the overall reliability of a UPS installation. Regular inspection of battery health, charging systems and UPS components can help identify potential issues before they affect critical operations.</p>
              </div>
              <div className="sp-features-grid">
                {bsrRelatedServices.map((r) => (
                  <div className="sp-feature-card reveal" key={r.title}>
                    <div className="sp-feature-card-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths.users}/></svg>
                    </div>
                    <h3>{r.title}</h3>
                    <p>{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="sp-why" style={{ padding: '60px 0' }}>
            <div className="container">
              <div className="sp-why-grid">
                <div className="reveal from-left">
                  <h2>Need the Right Battery for Your Power Backup System?</h2>
                  <p>Choosing the right battery is essential for maintaining reliable backup power. Power Consilium System can help businesses assess their battery requirements, evaluate suitable configurations and plan battery supply or replacement according to their equipment specifications.</p>
                  <a href="#contact" className="sp-btn-primary" style={{ display: 'inline-block', marginTop: '1.5rem' }}>Get a Battery Supply Quote</a>
                </div>
                <div className="reveal from-right">
                  <img src={altImages[3]} alt={service.title} className="sp-why-image" loading="eager" />
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default ServicePage;
