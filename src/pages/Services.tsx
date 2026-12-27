import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ALL_SERVICES } from '../data/siteData';

export default function Services() {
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
            <div className="badge-orange mb-6">⟹ Our Expertise</div>
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] sm:leading-[1.05] text-slate-900 mb-6">
              Everything You Need <span className="gradient-text">To Succeed Online</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              We offer a complete suite of digital services — from strategy and design to development
              and ongoing support.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ALL_SERVICES.map((srv) => (
              <div
                key={srv.slug}
                className="rounded-3xl glass border border-slate-200 p-8 flex flex-col hover:border-primary/40 transition-all group"
              >
                <div
                  className={`h-2 w-16 rounded-full bg-gradient-to-r ${srv.accent} mb-6`}
                />
                <h2 className="font-display font-bold text-2xl text-slate-900 mb-3">{srv.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">{srv.description}</p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {srv.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/services/${srv.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors"
                >
                  Discover More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding relative z-10">
        <div className="container-custom">
          <div className="rounded-3xl glass border border-slate-200 p-7 sm:p-10 md:p-16 text-center relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-rose-200/30" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-slate-900">
                Not Sure Which Service <span className="gradient-text">You Need?</span>
              </h2>
              <p className="text-slate-600 text-lg">
                Let&apos;s have a quick strategy call. We&apos;ll help you identify the technical gaps
                and opportunities in your business.
              </p>
              <div className="pt-2">
                <Link to="/contact" className="btn-primary">
                  Book a Free Consultation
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
