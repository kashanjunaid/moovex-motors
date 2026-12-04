import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { vehicles, PageBanner, FormField, SuccessMessage } from './_shared';


function TestDrivePage() {
  const [submitted, setSubmitted] = useState(false);
  const params = new URLSearchParams(window.location.search);
  const selectedCar = params.get('car') || '';

  return (
    <>
      <PageBanner
        label="EXPERIENCE YOUR NEXT CAR"
        title="Book A Test Drive"
        description="Get behind the wheel and experience your preferred vehicle."
      />

      <section className="content-page-section">
        <div className="container content-page-grid">

          <div className="content-page-copy">
            <span className="eyebrow">YOUR NEXT DRIVE STARTS HERE</span>
            <h2>Experience It<br /><span>For Yourself.</span></h2>
            <p>
              A test drive is a great way to explore the comfort,
              features and driving experience of a vehicle.
              Send us your preferred date and vehicle details.
            </p>

            <div className="benefit-list">
              <div><CheckCircle2 /> Choose your preferred vehicle</div>
              <div><CheckCircle2 /> Request a convenient date</div>
              <div><CheckCircle2 /> Our team will confirm availability</div>
            </div>
          </div>

          <div className="form-card">
            <h3>Test Drive Request</h3>
            <p>Complete the form to request an appointment.</p>

            {submitted ? (
              <SuccessMessage message="Your test drive request has been recorded in this demo. Our team will need to confirm the appointment." />
            ) : (
              <form onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}>
                <FormField label="Full Name" name="name" placeholder="Your full name" />
                <FormField label="Email Address" name="email" type="email" placeholder="Your email address" />
                <FormField label="Phone Number" name="phone" placeholder="Your phone number" />

                <label className="form-label" htmlFor="test-car">Select Vehicle</label>
                <select id="test-car" name="vehicle" defaultValue={selectedCar} required>
                  <option value="">Choose a vehicle</option>
                  {vehicles.map((car) => (
                    <option key={car.id} value={car.name}>{car.name}</option>
                  ))}
                </select>

                <div className="form-row">
                  <div>
                    <label className="form-label" htmlFor="test-date">Preferred Date</label>
                    <input id="test-date" name="date" type="date" required />
                  </div>
                  <div>
                    <label className="form-label" htmlFor="test-time">Preferred Time</label>
                    <select id="test-time" name="time" required>
                      <option value="">Choose time</option>
                      <option>Morning</option>
                      <option>Afternoon</option>
                      <option>Evening</option>
                    </select>
                  </div>
                </div>

                <button className="btn btn-gold form-submit" type="submit">
                  Request Test Drive <ArrowRight size={17} />
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </>
  );
}

export default TestDrivePage;
