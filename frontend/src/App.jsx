import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import InvestorPortal from './pages/InvestorPortal';
import FarmerPortal from './pages/FarmerPortal';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 relative overflow-hidden">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/investor" element={<InvestorPortal />} />
          <Route path="/farmer" element={<FarmerPortal />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
