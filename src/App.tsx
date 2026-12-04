import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/Home';
import InventoryPage from './pages/Inventory';
import CarDetailsPage from './pages/CarDetails';
import FinancingPage from './pages/Financing';
import AboutPage from './pages/About';
import ContactPage from './pages/Contact';
import TestDrivePage from './pages/BookTestDrive';
import { PageNotFound } from './pages/_shared';

function SiteLayout() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/new-cars" element={<InventoryPage condition="New" />} />
          <Route path="/used-cars" element={<InventoryPage condition="Used" />} />
          <Route path="/car/:id" element={<CarDetailsPage />} />
          <Route path="/financing" element={<FinancingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/book-test-drive" element={<TestDrivePage />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <Footer />
      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ChevronRight />
      </button>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  );
}

export default App;
