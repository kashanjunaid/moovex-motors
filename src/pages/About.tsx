import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, CarFront, Phone } from 'lucide-react';
import { PageBanner } from './_shared';


function AboutPage() {
  return (
    <>
      <PageBanner
        label="GET TO KNOW US"
        title="About Moovex Motors"
        description="A better vehicle buying experience, built around you."
      />

      <section className="about-section full-about">
        <div className="container about-grid">

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85"
              alt="Moovex Motors vehicles"
            />
            <div className="about-image-caption">
              <span>MOOVEX MOTORS</span>
              <strong>Driven By Excellence</strong>
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">OUR STORY</span>
            <h2>More Than Cars.<br /><span>A Better Experience.</span></h2>

            <p>
              At Moovex Motors, we believe choosing a vehicle
              should be an enjoyable and confident experience.
              Our goal is to make discovering your next car
              simple and straightforward.
            </p>

            <p>
              We focus on presenting a carefully selected
              collection of vehicles and helping customers
              explore the options that suit their needs.
            </p>

            <div className="about-points">
              <div><ShieldCheck /> Quality-focused selection</div>
              <div><CarFront /> A diverse vehicle collection</div>
              <div><Phone /> Customer-first support</div>
            </div>

            <Link to="/inventory" className="btn btn-gold">
              Explore Our Inventory <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WHAT MATTERS TO US</span>
              <h2>Our <span>Commitment</span></h2>
            </div>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"><ShieldCheck /></div>
              <h3>Trust</h3>
              <p>Clear communication and a customer-focused approach at every step.</p>
            </div>

            <div className="service-card">
              <div className="service-icon"><CarFront /></div>
              <h3>Quality</h3>
              <p>A vehicle collection selected with attention to quality and value.</p>
            </div>

            <div className="service-card">
              <div className="service-icon"><HeartIcon /></div>
              <h3>Service</h3>
              <p>Helpful guidance to make your vehicle search easier.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function HeartIcon() {
  return <ShieldCheck />;
}

export default AboutPage;
