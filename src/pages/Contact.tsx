import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { PageBanner, FormField, SuccessMessage } from './_shared';


function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const params = new URLSearchParams(window.location.search);
  const selectedCar = params.get('car') || '';

  return (
    <>
      <PageBanner
        label="WE ARE HERE TO HELP"
        title="Contact Us"
        description="Talk to our team about vehicles, enquiries and appointments."
      />

      <section className="content-page-section">
        <div className="container contact-page-grid">

          <div className="contact-info-column">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>We'd Love To<br /><span>Hear From You.</span></h2>
            <p>
              Have a question about a vehicle or need more
              information? Send us a message and our team
              will be happy to assist.
            </p>

            <div className="contact-info-card">
              <Phone />
              <div><strong>Phone</strong><span>Contact our sales team</span></div>
            </div>

            <div className="contact-info-card">
              <Mail />
              <div><strong>Email</strong><span>info@moovexmotors.com</span></div>
            </div>

            <div className="contact-info-card">
              <MapPin />
              <div><strong>Showroom</strong><span>Contact us for showroom location</span></div>
            </div>

            <div className="contact-info-card">
              <Clock />
              <div><strong>Business Hours</strong><span>Please contact us for current hours</span></div>
            </div>
          </div>

          <div className="form-card">
            <h3>Send Us A Message</h3>
            <p>Fill out the form below to send an enquiry.</p>

            {submitted ? (
              <SuccessMessage message="Thank you for your enquiry. Your message has been recorded in this demo form." />
            ) : (
              <form onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}>
                <FormField label="Full Name" name="name" placeholder="Your full name" />
                <FormField label="Email Address" name="email" type="email" placeholder="Your email address" />
                <FormField label="Phone Number" name="phone" placeholder="Your phone number" />

                <label className="form-label" htmlFor="contact-car">Vehicle of Interest</label>
                <input id="contact-car" name="vehicle" defaultValue={selectedCar} placeholder="Which vehicle are you interested in?" />

                <label className="form-label" htmlFor="contact-message">Your Message</label>
                <textarea id="contact-message" name="message" rows={5} required placeholder="How can we help you?"></textarea>

                <button className="btn btn-gold form-submit" type="submit">
                  Send Message <ArrowRight size={17} />
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </>
  );
}

export default ContactPage;
