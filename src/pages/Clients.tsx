import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Sparkles } from 'lucide-react';
import { COMPANIES } from '../data/siteData';
import CompanyLogo from '../components/CompanyLogo';

const INDUSTRIES = ['All', 'E-Commerce', 'Food & Beverage', 'SaaS & AI', 'Enterprise'] as const;

export default function Clients() {
  const [selected, setSelected] = useState<(typeof INDUSTRIES)[number]>('All');

  const filtered =
    selected === 'All' ? COMPANIES : COMPANIES.filter((c) => c.industry === selected);

  return (
    <div className="relative overflow-hidden">
      <section className="pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pt-44 relative z-10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="badge-orange mb-6">
              <Building2 className="w-3.5 h-3.5" />
              Trusted Partners
            </div>
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] sm:leading-[1.05] text-slate-900 mb-6">
              Brands That <span className="gradient-text">Scale With Us</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              We partner with ambitious startups and growing enterprises across industries to craft
              high-impact digital products.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 mt-10 sm:mt-12">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setSelected(ind)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  selected === ind
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((company) => (
              <div
                key={company.id}
                className="relative rounded-3xl glass border border-slate-200 p-7 flex flex-col items-start hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
              >
                <div className="w-full flex items-center justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl border flex items-center justify-center group-hover:scale-110 transition-transform ${company.accentBg} ${company.accentText}`}
                  >
                    <CompanyLogo id={company.id} className="w-7 h-7" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-[11px] font-bold text-slate-700">
                    <Sparkles className="w-3 h-3 text-primary" />
                    {company.impact}
                  </span>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                  {company.industry}
                </span>
                <h2 className="font-display font-bold text-2xl text-slate-900 mb-2">
                  {company.name}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{company.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-padding relative z-10">
        <div className="container-custom">
          <div className="rounded-3xl glass border border-slate-200 p-7 sm:p-10 md:p-16 text-center relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-rose-200/30" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-slate-900">
                Ready To Join Our <span className="gradient-text">Client Roster?</span>
              </h2>
              <p className="text-slate-600 text-lg">
                We don&apos;t just build products; we build partnerships. Let&apos;s discuss how we can
                help your business reach its full potential.
              </p>
              <div className="pt-2">
                <Link to="/contact" className="btn-primary">
                  Inquire Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
