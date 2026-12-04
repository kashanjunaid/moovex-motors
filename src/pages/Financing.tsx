import { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PageBanner, FormField, SuccessMessage } from './_shared';


function FinancingPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageBanner
        label="FLEXIBLE FINANCE OPTIONS"
        title="Vehicle Financing"
        description="Take the next step towards owning your preferred vehicle."
      />

      <section className="content-page-section">
        <div className="container content-page-grid">

          <div className="content-page-copy">
            <span className="eyebrow">MAKE YOUR NEXT MOVE</span>
            <h2>Let's Make Your<br /><span>Dream Car Possible.</span></h2>
            <p>
              Finding the right vehicle is only the beginning.
              Our team can help you understand available finance
              options and guide you through the next steps.
            </p>

            <div className="benefit-list">
              <div><CheckCircle2 /> Personalised assistance</div>
              <div><CheckCircle2 /> Simple enquiry process</div>
              <div><CheckCircle2 /> Guidance from our team</div>
            </div>

            <p className="form-note">
              Submitting this form is an enquiry only. It does not
              represent loan approval or a finance offer.
            </p>
          </div>

          <div className="form-card">
            <h3>Finance Enquiry</h3>
            <p>Share your details and our team will contact you.</p>

            {submitted ? (
              <SuccessMessage message="Your finance enquiry has been prepared. Please contact our team to complete the next steps." />
            ) : (
              <form onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}>
                <div className="form-row">
                  <FormField label="Full Name" name="name" placeholder="Your full name" />
                  <FormField label="Email Address" name="email" type="email" placeholder="Your email" />
                </div>

                <div className="form-row">
                  <FormField label="Phone Number" name="phone" placeholder="Your phone number" />
                  <FormField label="Vehicle of Interest" name="vehicle" placeholder="Vehicle name" />
                </div>

                <div className="form-row">
                  <FormField label="Estimated Budget (USD)" name="budget" placeholder="e.g. 50000" />
                  <FormField label="Preferred Deposit (USD)" name="deposit" placeholder="e.g. 10000" />
                </div>

                <label className="form-label" htmlFor="finance-message">Additional Information</label>
                <textarea id="finance-message" name="message" rows={4} placeholder="Tell us more about your requirements"></textarea>

                <button className="btn btn-gold form-submit" type="submit">
                  Submit Finance Enquiry <ArrowRight size={17} />
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </>
  );
}

export default FinancingPage;
