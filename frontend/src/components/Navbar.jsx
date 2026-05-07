import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path 
    ? 'text-brand-green font-bold relative after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-brand-green after:rounded-full' 
    : 'text-slate-500 hover:text-brand-green transition-colors font-medium';

  const isMobileActive = (path) => location.pathname === path
    ? 'text-brand-green font-bold bg-brand-green/10 px-4 py-3 rounded-xl'
    : 'text-slate-600 font-medium px-4 py-3 hover:bg-slate-50 rounded-xl transition-colors';

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="fixed w-full top-0 z-50 pt-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="glass-panel rounded-[2rem] px-6 py-4 flex justify-between items-center shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white/60 relative z-20">
          <Link to="/" className="text-xl md:text-2xl font-black tracking-tight flex items-center gap-2 hover:scale-105 transition-transform" onClick={() => setIsMobileMenuOpen(false)}>
            <span className="gradient-text font-black tracking-tighter">AI Powered Agricultural Platform</span> <span className="animate-pulse-slow">🌱</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/investor" className={isActive('/investor')}>Investor</Link>
            <Link to="/farmer" className={isActive('/farmer')}>Farmer</Link>
            <div className="w-px h-6 bg-slate-200 mx-2"></div>
            <Link to="/about" className={isActive('/about')}>About</Link>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-600 hover:text-brand-green transition-colors p-2"
            onClick={toggleMenu}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden absolute top-[80px] left-4 right-4 glass-card rounded-[2rem] p-4 transition-all duration-300 origin-top z-10 border border-white/60 shadow-xl ${isMobileMenuOpen ? 'scale-y-100 opacity-100 visible' : 'scale-y-0 opacity-0 invisible'}`}>
          <div className="flex flex-col gap-2">
            <Link to="/" className={isMobileActive('/')} onClick={toggleMenu}>Home</Link>
            <Link to="/investor" className={isMobileActive('/investor')} onClick={toggleMenu}>Investor Portal</Link>
            <Link to="/farmer" className={isMobileActive('/farmer')} onClick={toggleMenu}>Farmer Portal</Link>
            <div className="h-px w-full bg-slate-200 my-2"></div>
            <Link to="/about" className={isMobileActive('/about')} onClick={toggleMenu}>About Us</Link>
            <Link to="/contact" className={isMobileActive('/contact')} onClick={toggleMenu}>Contact Support</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
