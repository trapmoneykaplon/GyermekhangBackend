import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: 'Megközelítésünk', href: '#filozofia' },
    { label: 'Eszközök', href: '#eszkozok' },
    { label: 'Kapcsolat', href: '#kapcsolat' },
  ];

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-orange-50/95 backdrop-blur-sm border-b border-orange-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-full bg-violet-500/20 border-2 border-violet-400 flex items-center justify-center">
            <Heart className="w-4 h-4 text-violet-500 fill-violet-300/50" />
          </div>
          <span className="font-bold text-lg text-violet-950 tracking-tight">Gyermekhang</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="text-violet-800 text-sm font-medium hover:text-violet-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/esemenyek"
            className={`text-sm font-medium transition-colors ${
              location.pathname === '/esemenyek'
                ? 'text-violet-600'
                : 'text-violet-800 hover:text-violet-600'
            }`}
          >
            Események
          </Link>
        </div>

        <div className="hidden md:flex items-center">
          <Link
            to="/esemenyek"
            className="bg-orange-400 hover:bg-orange-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Programjaink
          </Link>
        </div>

        <button
          className="md:hidden text-violet-900 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-orange-50 border-t border-orange-200 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="text-violet-800 text-sm font-medium hover:text-violet-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Link
            to="/esemenyek"
            className="text-violet-800 text-sm font-medium hover:text-violet-600 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Események
          </Link>
          <Link
            to="/esemenyek"
            className="bg-orange-400 text-white text-sm font-semibold px-5 py-2.5 rounded-full text-center"
            onClick={() => setMenuOpen(false)}
          >
            Programjaink
          </Link>
        </div>
      )}
    </nav>
  );
}
