import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, Gauge, Fuel, Settings2, ShieldCheck, Mail } from 'lucide-react';
import { vehicles, formatPrice, PageBanner, PageNotFound } from './_shared';


function CarDetailsPage() {
  const { id } = useParams();
  const car = vehicles.find((item) => item.id === Number(id));

  if (!car) {
    return (
      <PageNotFound />
    );
  }

  return (
    <>
      <PageBanner
        label="VEHICLE DETAILS"
        title={car.name}
        description={`${car.year} ${car.make} ${car.model}`}
      />

      <section className="details-section">
        <div className="container details-grid">

          <div className="details-main">
            <div className="details-main-image">
              <img src={car.image} alt={car.name} />
              <span className={`vehicle-condition ${car.condition.toLowerCase()}`}>
                {car.condition}
              </span>
            </div>

            {car.images && (
              <div className="details-thumbnails">
                {car.images.map((image) => (
                  <img key={image} src={image} alt={car.name} />
                ))}
              </div>
            )}

            <div className="details-description">
              <span className="eyebrow">ABOUT THIS VEHICLE</span>
              <h2>{car.name}</h2>
              <p>{car.description}</p>
            </div>

            <div className="details-specifications">
              <h3>Vehicle Specifications</h3>

              <div className="specification-grid">
                <div><span>Make</span><strong>{car.make}</strong></div>
                <div><span>Model</span><strong>{car.model}</strong></div>
                <div><span>Year</span><strong>{car.year}</strong></div>
                <div><span>Condition</span><strong>{car.condition}</strong></div>
                <div><span>Mileage</span><strong>{car.mileage.toLocaleString()} mi</strong></div>
                <div><span>Fuel Type</span><strong>{car.fuel}</strong></div>
                <div><span>Transmission</span><strong>{car.transmission}</strong></div>
                <div><span>Body Type</span><strong>{car.category}</strong></div>
              </div>
            </div>
          </div>

          <aside className="details-sidebar">
            <span className="eyebrow">OUR PRICE</span>
            <div className="details-price">{formatPrice(car.price)}</div>
            <h3>{car.name}</h3>

            <div className="details-quick-specs">
              <div><CalendarDays /> {car.year}</div>
              <div><Gauge /> {car.mileage.toLocaleString()} miles</div>
              <div><Fuel /> {car.fuel}</div>
              <div><Settings2 /> {car.transmission}</div>
            </div>

            <Link
              to={`/book-test-drive?car=${encodeURIComponent(car.name)}`}
              className="btn btn-gold details-action"
            >
              Book A Test Drive <ArrowRight size={17} />
            </Link>

            <Link
              to={`/contact?car=${encodeURIComponent(car.name)}`}
              className="btn btn-dark details-action"
            >
              Enquire About This Car <Mail size={16} />
            </Link>

            <div className="details-trust">
              <ShieldCheck />
              <span>Our team is ready to help you find your next vehicle.</span>
            </div>
          </aside>

        </div>
      </section>
    </>
  );
}

export default CarDetailsPage;
