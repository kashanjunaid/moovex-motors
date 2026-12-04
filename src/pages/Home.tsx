import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, ArrowUpRight, CalendarDays, CarFront, ShieldCheck, Phone, Mail, Clock } from 'lucide-react';
import { vehicles, VehicleGrid } from './_shared';


function HomePage() {
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  const makes = [...new Set(vehicles.map((car) => car.make))];

  const models = [
    ...new Set(
      vehicles
        .filter((car) => car.make === selectedMake)
        .map((car) => car.model)
    )
  ];

  const years = [
    ...new Set(
      vehicles
        .filter(
          (car) =>
            car.make === selectedMake &&
            car.model === selectedModel
        )
        .map((car) => car.year.toString())
    )
  ];

  const navigate = useNavigate();

  const findVehicle = () => {
    navigate(
      `/inventory?make=${encodeURIComponent(selectedMake)}&model=${encodeURIComponent(selectedModel)}&year=${selectedYear}`
    );
  };

  return (
    <>
      <section className="hero">
        <div className="hero-image"></div>
        <div className="hero-overlay"></div>

        <div className="container hero-content">
          <div className="hero-label">
            <span></span>
            YOUR JOURNEY STARTS HERE
          </div>

          <h1>
            Drive Your
            <br />
            <span>Dream.</span>
          </h1>

          <p>
            Discover exceptional vehicles, premium quality
            and a car buying experience designed around you.
          </p>

          <div className="hero-buttons">
            <Link to="/inventory" className="btn btn-gold">
              Explore Inventory <ArrowRight size={17} />
            </Link>

            <Link to="/about" className="btn btn-outline">
              Discover More <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="hero-stats">
            <div><strong>Premium</strong><span>Vehicle Collection</span></div>
            <div><strong>Trusted</strong><span>Buying Experience</span></div>
            <div><strong>Quality</strong><span>Every Mile Matters</span></div>
          </div>
        </div>

        <div className="hero-side-text">MOOVEX MOTORS</div>
      </section>

      {/* VEHICLE FINDER */}
      <section className="finder-section">
        <div className="container">
          <div className="finder-panel">

            <div className="finder-title">
              <span className="eyebrow">FIND YOUR MATCH</span>
              <h2>Find Your Next Car</h2>
              <p>Choose your preferences to explore our collection.</p>
            </div>

            <div className="finder-selects">

              <div className="finder-field">
                <label>SELECT MAKE</label>
                <select
                  value={selectedMake}
                  onChange={(e) => {
                    setSelectedMake(e.target.value);
                    setSelectedModel('');
                    setSelectedYear('');
                  }}
                >
                  <option value="">Choose Make</option>
                  {makes.map((make) => (
                    <option key={make}>{make}</option>
                  ))}
                </select>
              </div>

              <div className="finder-field">
                <label>SELECT MODEL</label>
                <select
                  value={selectedModel}
                  disabled={!selectedMake}
                  onChange={(e) => {
                    setSelectedModel(e.target.value);
                    setSelectedYear('');
                  }}
                >
                  <option value="">Choose Model</option>
                  {models.map((model) => (
                    <option key={model}>{model}</option>
                  ))}
                </select>
              </div>

              <div className="finder-field">
                <label>SELECT YEAR</label>
                <select
                  value={selectedYear}
                  disabled={!selectedModel}
                  onChange={(e) => setSelectedYear(e.target.value)}
                >
                  <option value="">Choose Year</option>
                  {years.map((year) => (
                    <option key={year}>{year}</option>
                  ))}
                </select>
              </div>

            </div>

            <button
              className="finder-button"
              disabled={!selectedMake || !selectedModel || !selectedYear}
              onClick={findVehicle}
            >
              <Search size={17} /> Find Vehicle
            </button>

          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro-section">
        <div className="container intro-grid">
          <div className="intro-left">
            <span className="eyebrow">WELCOME TO MOOVEX MOTORS</span>
            <h2>More Than Cars.<br /><span>A Better Experience.</span></h2>
          </div>

          <div className="intro-right">
            <p>
              At Moovex Motors, we believe finding your next car
              should be exciting, simple and rewarding. Explore
              carefully selected vehicles and discover a better
              way to get behind the wheel.
            </p>
            <Link to="/about" className="text-link">
              Learn About Us <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="category-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">EXPLORE OUR COLLECTION</span>
              <h2>Find The Right <span>Vehicle</span></h2>
            </div>
            <p>A collection of vehicles for every journey and every lifestyle.</p>
          </div>

          <div className="category-grid">
            <Link to="/inventory" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
                alt="Luxury SUVs"
              />
              <span className="category-overlay"></span>
              <div>
                <small>EXPLORE COLLECTION</small>
                <h3>Luxury SUVs</h3>
                <ArrowUpRight />
              </div>
            </Link>

            <Link to="/new-cars" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85"
                alt="Luxury cars"
              />
              <span className="category-overlay"></span>
              <div>
                <small>EXPLORE COLLECTION</small>
                <h3>New Cars</h3>
                <ArrowUpRight />
              </div>
            </Link>

            <Link to="/used-cars" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85"
                alt="Pre-owned cars"
              />
              <span className="category-overlay"></span>
              <div>
                <small>QUALITY SELECTION</small>
                <h3>Pre-Owned</h3>
                <ArrowUpRight />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED INVENTORY */}
      <section className="inventory-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR VEHICLE COLLECTION</span>
              <h2>Featured <span>Inventory</span></h2>
            </div>
            <Link to="/inventory" className="text-link">
              View All Vehicles <ArrowRight size={16} />
            </Link>
          </div>

          <VehicleGrid items={vehicles.filter((car) => car.featured)} />

          <div className="inventory-footer">
            <Link to="/inventory" className="btn btn-dark">
              View Full Collection <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE MOOVEX ADVANTAGE</span>
              <h2>Confidence In <span>Every Drive</span></h2>
            </div>
            <p>We make your car buying journey easier with service you can trust.</p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"><ShieldCheck /></div>
              <h3>Quality Vehicles</h3>
              <p>Carefully selected vehicles with a focus on quality, value and reliability.</p>
              <Link to="/inventory">Explore Cars <ArrowRight size={15} /></Link>
            </div>

            <div className="service-card">
              <div className="service-icon"><CarFront /></div>
              <h3>Easy Car Buying</h3>
              <p>A straightforward and customer-focused experience from enquiry to delivery.</p>
              <Link to="/contact">Get Started <ArrowRight size={15} /></Link>
            </div>

            <div className="service-card">
              <div className="service-icon"><CalendarDays /></div>
              <h3>Book A Test Drive</h3>
              <p>Experience your preferred vehicle and make your decision with confidence.</p>
              <Link to="/book-test-drive">Book Appointment <ArrowRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-section">
        <div className="container about-grid">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85"
              alt="Premium vehicle"
            />
            <div className="about-image-caption">
              <span>MOOVEX MOTORS</span>
              <strong>Driven By Excellence</strong>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">WHO WE ARE</span>
            <h2>Your Destination<br />For <span>Better Driving.</span></h2>
            <p>
              Moovex Motors is built around a simple idea:
              making quality vehicles accessible through
              a better customer experience.
            </p>
            <p>
              From discovering the right vehicle to arranging
              your next test drive, we are here to make every
              step straightforward.
            </p>

            <div className="about-points">
              <div><ShieldCheck /> Quality-focused selection</div>
              <div><CarFront /> Vehicles for every lifestyle</div>
              <div><Phone /> Customer-first support</div>
            </div>

            <Link to="/about" className="btn btn-gold">
              About Moovex <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-panel">
            <div className="contact-content">
              <span className="eyebrow">LET'S GET YOU MOVING</span>
              <h2>Ready For Your<br /><span>Next Journey?</span></h2>
              <p>
                Have a question or found a vehicle you love?
                Get in touch with our team today.
              </p>

              <div className="contact-details">
                <div><Phone /> <span>Contact our sales team</span></div>
                <div><Mail /> <span>Send us an enquiry</span></div>
                <div><Clock /> <span>We're here to help</span></div>
              </div>

              <Link to="/contact" className="btn btn-gold">
                Contact Our Team <ArrowRight size={17} />
              </Link>
            </div>

            <div className="contact-image">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
                alt="Sports car"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
