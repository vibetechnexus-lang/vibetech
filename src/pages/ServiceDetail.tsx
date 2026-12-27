import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_DETAILS } from '../data/siteData';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = (slug && SERVICE_DETAILS[slug]) || SERVICE_DETAILS.web;

  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-44 relative z-10">
        <div className="container-custom">
          <motion.div
            key={service.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl"
          >
            <div className="badge-orange mb-6">⟹ {service.badge}</div>
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] sm:leading-[1.05] text-slate-900 mb-6">
              {service.titlePrefix}
              <span className="gradient-text">{service.titleHighlight}</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed mb-8">
              {service.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/portfolio" className="btn-outline">
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What's Included */}
      <section className="section-padding relative z-10 border-t border-slate-200 bg-slate-100/60">
        <div className="container-custom">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mb-3">
              What&apos;s <span className="gradient-text">Included</span>
            </h2>
            <p className="text-slate-600">
              A comprehensive toolset engineered for your commercial success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.included.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3.5 p-5 rounded-2xl glass border border-slate-200"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="font-medium text-slate-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elite Advantages */}
      <section className="section-padding relative z-10">
        <div className="container-custom">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mb-12">
            Elite <span className="gradient-text">Advantages</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.advantages.map((adv) => (
              <div
                key={adv.num}
                className="rounded-3xl glass border border-slate-200 p-7 hover:border-primary/40 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary font-display font-black flex items-center justify-center mb-5">
                  {adv.num}
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{adv.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Stack */}
      <section className="section-padding relative z-10 border-t border-slate-200 bg-slate-100/60">
        <div className="container-custom">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mb-8">
            Modern <span className="gradient-text">Stack</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            {service.stack.map((tech) => (
              <span
                key={tech}
                className="px-5 py-2.5 rounded-full glass border border-slate-200 text-sm font-semibold text-slate-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative z-10">
        <div className="container-custom">
          <div className="rounded-3xl glass border border-slate-200 p-7 sm:p-10 md:p-16 text-center relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-rose-200/30" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-slate-900">
                Ready to Redefine Your <span className="gradient-text">Digital Presence?</span>
              </h2>
              <p className="text-slate-600 text-lg">
                Let&apos;s discuss how we can leverage our tech stack and process to deliver
                exceptional results for your business.
              </p>
              <div className="pt-2">
                <Link to="/contact" className="btn-primary">
                  Start Your Transformation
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
