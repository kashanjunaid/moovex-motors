import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { vehicles, PageBanner, VehicleGrid } from './_shared';


function InventoryPage({ condition }: { condition?: 'New' | 'Used' }) {
  const params = new URLSearchParams(window.location.search);

  const [search, setSearch] = useState('');
  const [make, setMake] = useState(params.get('make') || '');
  const [model, setModel] = useState(params.get('model') || '');
  const [year, setYear] = useState(params.get('year') || '');
  const [sort, setSort] = useState('featured');

  const pageTitle = condition === 'New'
    ? 'New Cars'
    : condition === 'Used'
      ? 'Pre-Owned Vehicles'
      : 'Our Inventory';

  const baseVehicles = vehicles.filter(
    (car) => !condition || car.condition === condition
  );

  const makes = [...new Set(baseVehicles.map((car) => car.make))];

  const models = [
    ...new Set(
      baseVehicles
        .filter((car) => !make || car.make === make)
        .map((car) => car.model)
    )
  ];

  const years = [
    ...new Set(
      baseVehicles
        .filter((car) =>
          (!make || car.make === make) &&
          (!model || car.model === model)
        )
        .map((car) => car.year.toString())
    )
  ];

  let filtered = baseVehicles.filter((car) => {
    return (
      car.name.toLowerCase().includes(search.toLowerCase()) &&
      (!make || car.make === make) &&
      (!model || car.model === model) &&
      (!year || car.year.toString() === year)
    );
  });

  if (sort === 'price-low') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sort === 'year-new') {
    filtered = [...filtered].sort((a, b) => b.year - a.year);
  }

  const clearFilters = () => {
    setSearch('');
    setMake('');
    setModel('');
    setYear('');
    setSort('featured');
  };

  return (
    <>
      <PageBanner
        label="DISCOVER YOUR NEXT VEHICLE"
        title={pageTitle}
        description="Explore our collection of carefully selected vehicles."
      />

      <section className="inventory-section inner-inventory">
        <div className="container">

          <div className="inventory-page-top">
            <div>
              <span className="eyebrow">MOOVEX MOTORS COLLECTION</span>
              <h2>{filtered.length} Vehicles Available</h2>
            </div>

            <div className="sort-control">
              <SlidersHorizontal size={17} />
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="year-new">Newest Year</option>
              </select>
            </div>
          </div>

          <div className="inventory-layout">

            <aside className="filter-sidebar">
              <h3>Filter Vehicles</h3>

              <label>Search Vehicle</label>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Enter car name"
              />

              <label>Make</label>
              <select
                value={make}
                onChange={(e) => {
                  setMake(e.target.value);
                  setModel('');
                  setYear('');
                }}
              >
                <option value="">All Makes</option>
                {makes.map((item) => <option key={item}>{item}</option>)}
              </select>

              <label>Model</label>
              <select
                value={model}
                disabled={!make}
                onChange={(e) => {
                  setModel(e.target.value);
                  setYear('');
                }}
              >
                <option value="">All Models</option>
                {models.map((item) => <option key={item}>{item}</option>)}
              </select>

              <label>Year</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="">All Years</option>
                {years.map((item) => <option key={item}>{item}</option>)}
              </select>

              <button className="filter-reset" onClick={clearFilters}>
                Clear All Filters
              </button>
            </aside>

            <div className="inventory-results">
              <VehicleGrid items={filtered} />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default InventoryPage;
