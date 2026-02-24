import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingElements from './components/ui/FloatingElements';

import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Facilities from './pages/Facilities';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// New Pages
import Jobs from './pages/Jobs';
import FeePayment from './pages/FeePayment';
import Labs from './pages/Labs';
import Sports from './pages/Sports';
import Extracurricular from './pages/Extracurricular';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-slate-50 overflow-x-hidden">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/facilities" element={<Facilities />} />
            <Route path="/facilities/labs" element={<Labs />} />
            <Route path="/facilities/sports" element={<Sports />} />
            <Route path="/facilities/extracurricular" element={<Extracurricular />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/fee-payment" element={<FeePayment />} />
          </Routes>
        </main>
        <Footer />
        <FloatingElements />
      </div>
    </Router>
  );
}

export default App;
