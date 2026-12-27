import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/siteData';

const CATEGORIES = ['All', 'Web', 'Web App', 'Mobile', 'AI', 'Design'] as const;

export default function Portfolio() {
  const [selected, setSelected] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    selected === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === selected);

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
            <div className="badge-orange mb-6">⟹ Our Portfolio</div>
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] sm:leading-[1.05] text-slate-900 mb-6">
              Work That Makes Us <span className="gradient-text">Proud</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              Over 150 successful deployments across diverse industries. Each project is a testament
              to our commitment to excellence.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 mt-10 sm:mt-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  selected === cat
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 relative z-10">
        <div className="container-custom">
          {filtered.length === 0 ? (
            <div className="rounded-3xl glass border border-slate-200 p-12 text-center text-slate-600">
              No featured case studies in {selected} yet — reach out to see private client work.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((project) => (
                <div
                  key={project.id}
                  className="group rounded-3xl glass border border-slate-200 overflow-hidden flex flex-col hover:border-primary/40 transition-all"
                >
                  <div className="relative h-60 overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-xs font-semibold text-slate-900">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h2 className="font-display font-bold text-2xl text-slate-900 mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors"
                    >
                      View Project
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-padding relative z-10">
        <div className="container-custom">
          <div className="rounded-3xl glass border border-slate-200 p-7 sm:p-10 md:p-16 text-center relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-rose-200/30" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5 sm:space-y-6">
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-slate-900">
                Ready To Be Our Next <span className="gradient-text">Success Story?</span>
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
