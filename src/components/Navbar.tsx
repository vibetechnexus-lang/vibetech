import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, ChevronDown, Phone, Menu, X } from 'lucide-react';
import { NAV_SERVICES } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-sm py-1'
          : 'bg-transparent py-2'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
              <Zap className="w-5 h-5 text-white fill-white/20" />
            </div>
            <span className="font-display font-extrabold text-2xl tracking-tight text-slate-900">
              Vibe<span className="text-primary">Tech</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-slate-900 font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors ${
                isActive('/about')
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                to="/services"
                className={`flex items-center gap-1 text-sm font-medium transition-colors py-2 ${
                  isActive('/services')
                    ? 'text-slate-900 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              {dropdownOpen && (
                <div className="absolute top-full left-0 pt-2 w-64">
                  <div className="rounded-2xl bg-white border border-slate-200 p-2 shadow-xl">
                    {NAV_SERVICES.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block px-4 py-2.5 rounded-xl text-sm text-slate-700 hover:text-primary hover:bg-slate-50 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/clients"
              className={`text-sm font-medium transition-colors ${
                isActive('/clients') || isActive('/portfolio')
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Clients
            </Link>
            <Link
              to="/estimate"
              className={`text-sm font-medium transition-colors ${
                isActive('/estimate')
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Estimate
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors ${
                isActive('/contact')
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href="tel:+917977467739"
              className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>+91 7977467739</span>
            </a>
            <Link to="/contact" className="btn-primary text-sm !py-2.5 !px-6">
              Book Free Call
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-2xl border-t border-slate-200 px-5 py-5 space-y-3 max-h-[calc(100vh-4rem)] overflow-y-auto shadow-lg">
          <Link to="/" className="block py-2 text-base font-medium text-slate-700 hover:text-primary">
            Home
          </Link>
          <Link to="/about" className="block py-2 text-base font-medium text-slate-700 hover:text-primary">
            About
          </Link>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Link
                to="/services"
                className="py-2 text-base font-medium text-slate-700 hover:text-primary"
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                aria-label="Toggle Services Submenu"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
            {mobileServicesOpen && (
              <div className="pl-4 space-y-1.5 border-l border-slate-200">
                {NAV_SERVICES.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block py-1.5 text-sm text-slate-600 hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link
            to="/clients"
            className="block py-2 text-base font-medium text-slate-700 hover:text-primary"
          >
            Clients
          </Link>
          <Link
            to="/estimate"
            className="block py-2 text-base font-medium text-slate-700 hover:text-primary"
          >
            Estimate
          </Link>
          <Link
            to="/contact"
            className="block py-2 text-base font-medium text-slate-700 hover:text-primary"
          >
            Contact
          </Link>
          <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
            <a href="tel:+917977467739" className="flex items-center gap-2 py-1 text-sm text-slate-700">
              <Phone className="w-4 h-4 text-primary" /> +91 7977467739
            </a>
            <Link to="/contact" className="btn-primary text-center w-full">
              Book Free Call
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
