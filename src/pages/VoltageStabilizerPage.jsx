import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Phone,
  Wrench,
  CheckCircle,
  Battery,
  MapPin,
  Zap,
  Settings,
  ChevronDown,
  ArrowRight,
  Home,
  Building2,
  Factory,
  ShoppingBag,
  GraduationCap,
  Stethoscope,
  Server,
  PlugZap,
  SlidersHorizontal,
  Monitor,
  Refrigerator,
  Tv,
  WashingMachine,
  AirVent,
  Music,
  Power,
  Gauge,
  ClipboardCheck,
  ShieldCheck,
  BadgeCheck,
  Search,
  Layers,
  Package,
  Timer,
  Boxes,
  CircuitBoard,
} from 'lucide-react';
import './UpsRentPage.css';
import './VoltageStabilizerPage.css';

const heroUsps = [
  { icon: SlidersHorizontal, text: 'Voltage Regulation', desc: 'Helps maintain a steady output for connected equipment.' },
  { icon: Home, text: 'Home & Commercial Use', desc: 'Solutions for residential, commercial and industrial needs.' },
  { icon: Gauge, text: 'Capacity Assessment', desc: 'Selection based on load and input voltage conditions.' },
  { icon: Phone, text: 'Product & Technical Guidance', desc: 'Understand types and requirements before choosing.' },
];

const importancePoints = [
  {
    title: 'Regulate voltage fluctuations',
    desc: 'Adjust the output voltage when the incoming supply rises or falls.',
  },
  {
    title: 'Support equipment protection',
    desc: 'Help protect compatible electrical equipment from unsuitable voltage conditions.',
  },
  {
    title: 'Maintain consistent operation',
    desc: 'Provide a more stable voltage supply to connected appliances.',
  },
  {
    title: 'Reduce voltage-related interruptions',
    desc: 'Help manage the impact of frequent voltage variations.',
  },
  {
    title: 'Support equipment reliability',
    desc: 'Ensure connected equipment receives voltage within its specified operating range.',
  },
];

const stabilizerTypes = [
  {
    icon: Settings,
    title: 'Automatic Voltage Stabilizer',
    desc: 'An automatic voltage stabilizer monitors incoming voltage and adjusts its output when fluctuations occur. It is suitable for applications where automatic voltage regulation is required.',
  },
  {
    icon: Monitor,
    title: 'Digital Voltage Stabilizer',
    desc: 'Digital stabilizers use electronic control systems to monitor and regulate voltage. Depending on the model, they may include digital input and output voltage displays and additional protection features.',
  },
  {
    icon: Settings,
    title: 'Servo Voltage Stabilizer',
    desc: 'A servo voltage stabilizer uses a servo motor-based mechanism to regulate output voltage. It is commonly considered for applications that require controlled voltage regulation for electrical equipment and connected loads.',
  },
  {
    icon: PlugZap,
    title: 'Single-Phase Voltage Stabilizer',
    desc: 'Single-phase stabilizers are commonly used in residential and smaller electrical applications. Their capacity should match the connected equipment electrical requirements.',
  },
  {
    icon: CircuitBoard,
    title: 'Three-Phase Voltage Stabilizer',
    desc: 'Three-phase stabilizers are designed for applications operating on three-phase electrical supplies. They may be considered for commercial and industrial equipment, depending on the load and voltage requirements.',
  },
];

const homeAppliances = [
  {
    icon: AirVent,
    title: 'Air Conditioners',
    desc: 'Help regulate voltage for compatible air conditioning units.',
  },
  {
    icon: Refrigerator,
    title: 'Refrigerators',
    desc: 'Support suitable voltage conditions for compressor-based appliances.',
  },
  {
    icon: Tv,
    title: 'Televisions',
    desc: 'Provide voltage regulation where required by the equipment specifications.',
  },
  {
    icon: WashingMachine,
    title: 'Washing Machines',
    desc: 'Help manage voltage variations affecting compatible washing machines.',
  },
  {
    icon: Music,
    title: 'Home Entertainment Systems',
    desc: 'Support voltage regulation for connected electronic equipment.',
  },
];

const selectionSteps = [
  {
    num: '01',
    title: 'Check the Equipment Load',
    desc: 'Review the power rating of the equipment you intend to connect. The stabilizer must have sufficient capacity to handle the connected load.',
  },
  {
    num: '02',
    title: 'Understand the Input Voltage Range',
    desc: 'Check the voltage conditions at the installation location. Choose a stabilizer that can operate within the expected input voltage range.',
  },
  {
    num: '03',
    title: 'Consider Starting Requirements',
    desc: 'Equipment containing motors and compressors may require additional power during startup. This requirement should be considered when selecting stabilizer capacity.',
  },
  {
    num: '04',
    title: 'Review Protection Features',
    desc: 'Depending on the model, stabilizers may include overload protection, high-voltage cut-off, low-voltage cut-off and other protective features.',
  },
  {
    num: '05',
    title: 'Consider the Application',
    desc: 'Residential, commercial and industrial applications have different electrical requirements. Select a stabilizer according to the type of equipment, load and operating environment.',
  },
];

const applicationItems = [
  'Residential buildings and apartments',
  'Offices and commercial establishments',
  'Retail outlets and business premises',
  'Healthcare facilities',
  'Educational institutions',
  'Industrial and technical facilities',
  'Equipment rooms and electrical installations',
];

const approachSteps = [
  {
    icon: ClipboardCheck,
    title: 'Understanding the Requirement',
    desc: 'The application, equipment type and voltage-related concerns are reviewed to understand the requirement.',
  },
  {
    icon: Gauge,
    title: 'Reviewing Electrical Load',
    desc: 'The connected load and equipment specifications are considered to identify the required capacity.',
  },
  {
    icon: Search,
    title: 'Identifying a Suitable Solution',
    desc: 'A suitable voltage regulation solution can be shortlisted based on the application and product specifications, subject to availability.',
  },
  {
    icon: Wrench,
    title: 'Installation Considerations',
    desc: 'Installation requirements, electrical connections and operating conditions should be checked according to the selected equipment manufacturer guidelines.',
  },
];

const relatedServices = [
  {
    icon: Power,
    title: 'Supply of Online UPS',
    desc: 'Explore online UPS supply solutions for applications requiring continuous power protection.',
    link: '/services/supply-of-online-ups',
  },
  {
    icon: Battery,
    title: 'Battery Supply & Replacements',
    desc: 'Explore UPS battery supply and replacement support for backup power systems.',
    link: '/services/ups-battery-supply-replacement',
  },
  {
    icon: Settings,
    title: 'UPS AMC Services',
    desc: 'Explore PAN India UPS AMC services for scheduled maintenance and repair support.',
    link: '/services/pan-india-ups-amc',
  },
];

const faqs = [
  {
    q: 'What is a voltage stabilizer?',
    a: 'A voltage stabilizer is an electrical device that regulates incoming voltage and maintains a suitable output voltage for connected equipment. It helps manage voltage fluctuations that may affect appliance operation.',
  },
  {
    q: 'Which type of voltage stabilizer is suitable for home use?',
    a: 'The suitable type depends on the appliance, power rating, input voltage range and electrical requirements. Single-phase and appliance-specific stabilizers are commonly considered for residential applications. For a voltage stabilizer for home use, check the equipment manufacturer recommendations before selecting a model.',
  },
  {
    q: 'Does every home appliance need a voltage stabilizer?',
    a: 'No. Many modern appliances have built-in voltage protection or support a wider input voltage range. Check the manufacturer recommendations before purchasing an external stabilizer.',
  },
  {
    q: 'Can one stabilizer be used for multiple appliances?',
    a: 'Yes, if the stabilizer is designed to handle the combined load and meets the electrical requirements of all connected appliances. The total load and starting power requirements must be considered.',
  },
  {
    q: 'What is the difference between a voltage stabilizer and a UPS?',
    a: 'A voltage stabilizer regulates incoming voltage but does not provide backup power during an outage. A UPS provides temporary backup power through its battery and may also offer voltage regulation, depending on its design.',
  },
  {
    q: 'Does a voltage stabilizer reduce electricity consumption?',
    a: 'A voltage stabilizer is primarily designed to regulate voltage, not reduce electricity consumption. Actual energy use depends on the connected equipment, its efficiency and operating conditions.',
  },
  {
    q: 'How do I know what stabilizer capacity I need?',
    a: 'Check the connected equipment power rating, input voltage requirements and starting load. The stabilizer capacity should be selected based on these factors and the expected operating conditions.',
  },
];

function VoltageStabilizerPage() {
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveFaq(0);

    document.title = 'Voltage Stabilizer Solutions for Home & Commercial Use';
    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta ? meta.getAttribute('content') : null;
    if (meta) {
      meta.setAttribute(
        'content',
        'Explore voltage stabilizer solutions for home, commercial and industrial applications. Understand stabilizer types, capacity and voltage protection requirements.'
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
    <div className="rent-page voltage-stabilizer-page">
      {/* Hero */}
      <section className="rent-hero">
        <div className="container">
          <div className="rent-hero-grid">
            <div>
              <span className="section-label">Voltage Stabilizer Solutions</span>
              <h1>Voltage Stabilizer Solutions for Reliable Power Protection</h1>
              <p className="rent-hero-desc">
                Voltage fluctuations can affect the performance and reliability of electrical
                equipment, from household appliances to commercial systems. A suitable{' '}
                <strong>voltage stabilizer</strong> helps regulate incoming voltage and maintain a
                consistent power supply for connected equipment.
              </p>
              <p className="rent-hero-desc">
                Power Consilium focuses on power protection solutions and helps businesses and
                customers understand their electrical requirements before selecting suitable
                equipment. Whether you need voltage regulation for household appliances, office
                equipment or other electrical applications, choosing the right stabilizer is
                important for reliable operation.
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
                <a href="#contact" className="rent-btn-primary">Contact Power Consilium</a>
              </div>
            </div>
            <div className="rent-hero-image-wrap">
              <img
                src="/images/voltage-stabilizer-service.jpg"
                alt="Voltage stabilizer for electrical equipment"
                className="rent-hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="rent-about">
        <div className="container">
          <span className="section-label">About the Solution</span>
          <div className="rent-about-grid">
            <div className="rent-about-content rent-reveal from-left">
              <h2>Voltage Stabilizer Solutions for Different Applications</h2>
              <p>
                A voltage stabilizer is an electrical device designed to regulate voltage when the
                incoming power supply fluctuates beyond the required range. It helps maintain a
                suitable output voltage for connected equipment, supporting reliable appliance
                operation.
              </p>
              <p>
                Voltage fluctuations may occur due to changing electrical loads, unstable power
                distribution or variations in the incoming supply. Using a suitably rated stabilizer
                can help manage these variations and protect compatible equipment.
              </p>
              <p>
                The right solution depends on the connected load, input voltage range, equipment
                requirements and operating environment. A stabilizer should be selected according to
                the electrical requirements of the connected equipment.
              </p>
              <p>
                Looking for a suitable voltage protection solution? Contact Power Consilium to
                discuss your requirements and product availability.
              </p>
            </div>
            <div className="rent-about-image-wrap rent-reveal from-right">
              <img
                src="/images/products/stabilizer.jpg"
                alt="Voltage stabilizer unit for power protection"
                className="rent-about-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Important */}
      <section className="rent-when">
        <div className="container">
          <div className="rent-when-grid">
            <div className="rent-when-image-wrap rent-reveal from-left">
              <img
                src="/images/service-inspection.jpg"
                alt="Electrical inspection for voltage stabilizer selection"
                className="rent-when-image"
              />
            </div>
            <div className="rent-when-content rent-reveal from-right">
              <span className="section-label">Why It Matters</span>
              <h2>Why Is a Voltage Stabilizer Important?</h2>
              <p>
                Electrical equipment is designed to operate within specific voltage limits. When the
                incoming voltage moves outside these limits, it may affect equipment performance and
                reliability.
              </p>
              <ul className="rent-when-list">
                {importancePoints.map((item) => (
                  <li key={item.title}>
                    <div className="rent-check-icon">
                      <CheckCircle size={14} />
                    </div>
                    <span>
                      <strong>{item.title}:</strong> {item.desc}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="stabilizer-note">
                A stabilizer should be selected according to the electrical requirements of the
                connected equipment. It does not replace proper wiring, earthing or circuit
                protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="rent-types">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Types</span>
            <h2>Types of Voltage Stabilizers</h2>
            <p className="section-subtitle">
              Different applications require different voltage regulation solutions. The following
              types are commonly considered based on equipment requirements and operating
              conditions.
            </p>
          </div>
          <div className="rent-types-grid stabilizer-types-grid">
            {stabilizerTypes.map((t) => (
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

      {/* Home Appliances */}
      <section className="rent-applications">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Home Applications</span>
            <h2>Voltage Stabilizer for Home Appliances</h2>
            <p className="section-subtitle">
              Household appliances require a suitable voltage supply to operate within their
              specified limits. A voltage stabilizer for home use may be considered in areas where
              frequent voltage fluctuations affect electrical equipment. Depending on the appliance
              and its built-in protection, stabilizers may be suitable for the applications below.
            </p>
          </div>
          <div className="rent-applications-grid stabilizer-appliances-grid">
            {homeAppliances.map((a) => (
              <div className="rent-application-card rent-reveal" key={a.title}>
                <div className="rent-application-icon">
                  <a.icon size={26} />
                </div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </div>
            ))}
          </div>
          <p className="stabilizer-note stabilizer-note--center">
            Not every modern appliance requires an external stabilizer. Always check the
            manufacturer voltage requirements and recommendations before selecting a voltage
            stabilizer for home appliances.
          </p>
        </div>
      </section>

      {/* How to Choose */}
      <section className="voltage-selection">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Selection Guide</span>
            <h2>How to Choose the Right Voltage Stabilizer</h2>
            <p className="section-subtitle">
              Selecting a stabilizer requires more than checking the appliance type. Its capacity and
              operating range must match the electrical conditions and connected equipment.
            </p>
          </div>
          <div className="voltage-selection-grid">
            {selectionSteps.map((s) => (
              <div className="voltage-selection-card rent-reveal" key={s.num}>
                <div className="voltage-selection-num">{s.num}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="rent-when">
        <div className="container">
          <div className="rent-when-grid">
            <div className="rent-when-content rent-reveal from-left">
              <span className="section-label">Applications</span>
              <h2>Applications of Voltage Stabilizers</h2>
              <p>
                Voltage regulation may be required across different environments where electrical
                equipment needs a suitable and consistent power supply. Common applications include:
              </p>
              <ul className="rent-when-list">
                {applicationItems.map((item) => (
                  <li key={item}>
                    <div className="rent-check-icon">
                      <CheckCircle size={14} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="stabilizer-note">
                The required stabilizer type and capacity depend on the electrical load and the
                operating conditions at each location.
              </p>
            </div>
            <div className="rent-when-image-wrap rent-reveal from-right">
              <img
                src="/images/service-installation.jpg"
                alt="Electrical installation for voltage stabilizer applications"
                className="rent-when-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="rent-included">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Our Approach</span>
            <h2>How Power Consilium Approaches Power Protection Requirements</h2>
            <p className="section-subtitle">
              Selecting suitable power protection equipment starts with understanding the
              application and its electrical requirements. Power Consilium works across UPS supply,
              battery solutions, installation and power infrastructure services. For voltage
              stabilizer requirements, product selection should be based on the connected equipment,
              electrical load and input voltage conditions.
            </p>
          </div>
          <div className="rent-included-grid voltage-approach-grid">
            {approachSteps.map((s) => (
              <div className="rent-included-card rent-reveal" key={s.title}>
                <div className="rent-included-icon">
                  <s.icon size={26} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="stabilizer-note stabilizer-note--center">
            Product availability and suitable options should be confirmed with Power Consilium
            directly.
          </p>
        </div>
      </section>

      {/* Why Choose / Related Services */}
      <section className="rent-coverage">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">Why Choose Us</span>
            <h2>Why Choose Power Consilium?</h2>
            <p className="section-subtitle">
              Power protection equipment should be selected according to actual electrical
              requirements rather than capacity estimates alone. Power Consilium offers solutions
              across UPS supply, battery supply and replacement, site inspection, load study and
              power infrastructure requirements. Customers can also explore related services.
            </p>
          </div>
          <div className="voltage-related-grid">
            {relatedServices.map((r) => {
              const content = (
                <>
                  <div className="rent-application-icon">
                    <r.icon size={24} />
                  </div>
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                  <span className="voltage-related-link">
                    {r.link ? 'Learn More' : 'Contact for details'} <ArrowRight size={15} />
                  </span>
                </>
              );
              return r.link ? (
                <Link to={r.link} className="voltage-related-card rent-reveal" key={r.title}>
                  {content}
                </Link>
              ) : (
                <div className="voltage-related-card rent-reveal" key={r.title}>
                  {content}
                </div>
              );
            })}
          </div>
          <p className="stabilizer-note stabilizer-note--center">
            For voltage stabilizer product availability and suitable options, contact Power
            Consilium directly.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="rent-faq">
        <div className="container">
          <div className="section-header rent-reveal">
            <span className="section-label">FAQ</span>
            <h2>Frequently Asked Questions About Voltage Stabilizers</h2>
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
            <h2>Contact Power Consilium for Voltage Protection Solutions</h2>
            <p>
              Looking for a suitable voltage regulation solution for your electrical equipment?
              Discuss your application, connected load and voltage requirements with Power Consilium.
              Contact the team to enquire about available products and suitable power protection
              solutions.
            </p>
            <a href="#contact" className="rent-btn-cta">
              Contact Power Consilium
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default VoltageStabilizerPage;
