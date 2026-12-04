import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Gauge,
  Fuel,
  Settings2,
  CarFront,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

/* VEHICLE DATA */

export type Vehicle = {
  id: number;
  name: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel: string;
  transmission: string;
  condition: 'New' | 'Used';
  category: string;
  image: string;
  images?: string[];
  description: string;
  featured?: boolean;
};

export const vehicles: Vehicle[] = [
  {
    id: 1,
    name: 'Mercedes-Benz GLE 450',
    make: 'Mercedes-Benz',
    model: 'GLE 450',
    year: 2024,
    price: 78500,
    mileage: 8500,
    fuel: 'Petrol',
    transmission: 'Automatic',
    condition: 'New',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Experience luxury, comfort and confident performance with the Mercedes-Benz GLE 450. A premium SUV designed for everyday comfort and exceptional journeys.',
    featured: true
  },
  {
    id: 2,
    name: 'BMW 530i M Sport',
    make: 'BMW',
    model: '530i M Sport',
    year: 2023,
    price: 52900,
    mileage: 12200,
    fuel: 'Petrol',
    transmission: 'Automatic',
    condition: 'Used',
    category: 'Sedan',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85',
    description: 'The BMW 530i M Sport combines refined styling, dynamic performance and premium comfort in a sophisticated executive sedan.'
  },
  {
    id: 3,
    name: 'Porsche Cayenne',
    make: 'Porsche',
    model: 'Cayenne',
    year: 2024,
    price: 96500,
    mileage: 3100,
    fuel: 'Petrol',
    transmission: 'Automatic',
    condition: 'New',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85',
    description: 'A distinctive luxury SUV that brings together sporty character, advanced engineering and everyday practicality.',
    featured: true
  },
  {
    id: 4,
    name: 'Range Rover Sport',
    make: 'Range Rover',
    model: 'Sport',
    year: 2022,
    price: 68900,
    mileage: 18400,
    fuel: 'Diesel',
    transmission: 'Automatic',
    condition: 'Used',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85',
    description: 'Enjoy confident road presence and versatile luxury with the Range Rover Sport, built for comfort on every journey.'
  }
];

export const formatPrice = (price: number) =>
  '$' + price.toLocaleString('en-US');

/* COMMON PAGE BANNER */

export function PageBanner({
  label,
  title,
  description
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-banner">
      <div className="container">
        <span className="eyebrow">{label}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>{title}</span>
        </div>
      </div>
    </section>
  );
}

/* VEHICLE CARD */

export function VehicleCard({ car }: { car: Vehicle }) {
  return (
    <article className="vehicle-card">
      <Link to={`/car/${car.id}`} className="vehicle-image">
        <img src={car.image} alt={car.name} />

        <span className={`vehicle-condition ${car.condition.toLowerCase()}`}>
          {car.condition}
        </span>

        <span className="vehicle-arrow">
          <ArrowUpRight size={19} />
        </span>
      </Link>

      <div className="vehicle-info">
        <div className="vehicle-year">{car.year} MODEL</div>
        <h3>
          <Link to={`/car/${car.id}`}>{car.name}</Link>
        </h3>

        <div className="vehicle-specs">
          <span><Gauge size={15} /> {car.mileage.toLocaleString()} mi</span>
          <span><Fuel size={15} /> {car.fuel}</span>
          <span><Settings2 size={15} /> {car.transmission}</span>
        </div>

        <div className="vehicle-bottom">
          <div>
            <small>OUR PRICE</small>
            <strong>{formatPrice(car.price)}</strong>
          </div>

          <Link to={`/car/${car.id}`} className="vehicle-detail-link">
            Details <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* VEHICLE GRID */

export function VehicleGrid({ items }: { items: Vehicle[] }) {
  if (items.length === 0) {
    return (
      <div className="no-vehicles">
        <CarFront size={42} />
        <h3>No Vehicles Found</h3>
        <p>Please try another search or filter.</p>
        <Link to="/inventory" className="btn btn-dark">
          View All Vehicles
        </Link>
      </div>
    );
  }

  return (
    <div className="vehicle-grid">
      {items.map((car) => (
        <VehicleCard key={car.id} car={car} />
      ))}
    </div>
  );
}

/* SHARED FORM ELEMENTS */

export function FormField({
  label,
  name,
  placeholder,
  type = 'text'
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div className="form-field">
      <label className="form-label" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required
      />
    </div>
  );
}

export function SuccessMessage({ message }: { message: string }) {
  return (
    <div className="success-message">
      <CheckCircle2 size={38} />
      <h3>Thank You!</h3>
      <p>{message}</p>
    </div>
  );
}

/* 404 PAGE */

export function PageNotFound() {
  return (
    <div className="not-found">
      <span>404</span>
      <h2>Page Not Found</h2>
      <p>The page or vehicle you are looking for could not be found.</p>
      <Link to="/" className="btn btn-gold">
        Back To Home <ArrowRight size={17} />
      </Link>
    </div>
  );
}
