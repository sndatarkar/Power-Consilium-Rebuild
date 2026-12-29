import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ServicePage from './pages/ServicePage';
import UpsAmcPage from './pages/UpsAmcPage';
import UpsRentPage from './pages/UpsRentPage';
import BatteryRentPage from './pages/BatteryRentPage';
import VoltageStabilizerPage from './pages/VoltageStabilizerPage';
import ServicesPage from './pages/ServicesPage';
import BlogIndex from './pages/BlogIndex';
import BlogDetail from './pages/BlogDetail';
import './App.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services/pan-india-ups-amc" element={<UpsAmcPage />} />
            <Route path="/services/supply-of-ups-on-rent" element={<UpsRentPage />} />
            <Route path="/services/battery-on-rent" element={<BatteryRentPage />} />
            <Route path="/services/voltage-stabilizer" element={<VoltageStabilizerPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:serviceId" element={<ServicePage />} />
            <Route path="/blog" element={<BlogIndex />} />
            <Route path="/blog/:blogId" element={<BlogDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
