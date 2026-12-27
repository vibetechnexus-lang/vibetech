import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, ArrowRight, MessageCircle } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <footer className="border-t border-slate-200 bg-white relative z-10">
        <div className="container-custom py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
            {/* Brand */}
            <div className="space-y-5">
              <Link to="/" className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white fill-white/20" />
                </div>
                <span className="font-display font-extrabold text-2xl tracking-tight text-slate-900">
                  Vibe<span className="text-primary">Tech</span>
                </span>
              </Link>
              <p className="text-sm text-slate-600 leading-relaxed">
                We transform ideas into premium digital experiences — websites, apps, and AI solutions
                that drive real growth.
              </p>
              <div className="space-y-2.5 text-sm text-slate-600">
                <a
                  href="mailto:hello@vibetech.online"
                  className="flex items-center gap-2.5 hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary" />
                  hello@vibetech.online
                </a>
                <a
                  href="tel:+917977467739"
                  className="flex items-center gap-2.5 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  +91 7977467739
                </a>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span>India (Global Remote Delivery)</span>
                </div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-display font-bold text-slate-900 uppercase tracking-wider text-sm mb-5">
                Services
              </h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>
                  <Link to="/services/web" className="hover:text-primary transition-colors">
                    Website Development
                  </Link>
                </li>
                <li>
                  <Link to="/services/app" className="hover:text-primary transition-colors">
                    Mobile Apps
                  </Link>
                </li>
                <li>
                  <Link to="/services/ecommerce" className="hover:text-primary transition-colors">
                    E-Commerce Stores
                  </Link>
                </li>
                <li>
                  <Link to="/services/ui-ux" className="hover:text-primary transition-colors">
                    UI/UX Design
                  </Link>
                </li>
                <li>
                  <Link to="/services/amc" className="hover:text-primary transition-colors">
                    Maintenance (AMC)
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-display font-bold text-slate-900 uppercase tracking-wider text-sm mb-5">
                Company
              </h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>
                  <Link to="/about" className="hover:text-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="hover:text-primary transition-colors">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link to="/estimate" className="hover:text-primary transition-colors">
                    Estimate
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Subscribe */}
            <div>
              <h4 className="font-display font-bold text-slate-900 uppercase tracking-wider text-sm mb-5">
                Subscribe
              </h4>
              <p className="text-sm text-slate-600 mb-4">
                Get the latest insights on digital growth and technology trends.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary"
                />
                <button type="submit" className="btn-primary w-full text-sm !py-2.5">
                  {subscribed ? 'Subscribed!' : 'Subscribe'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 VibeTech. All rights reserved. Made with ❤️ in India.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-slate-900 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-slate-900 transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917977467739"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-2xl shadow-emerald-500/30 hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
      </a>
    </>
  );
}
