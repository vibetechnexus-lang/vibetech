import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Sparkles,
  Code2,
  Palette,
  Cpu,
  TrendingUp,
  CheckCircle2,
  Clock,
  Shield,
  Layers,
  BadgeDollarSign,
  ExternalLink,
  Building2,
} from 'lucide-react';
import { PROJECTS, TECH_STACK, COMPANIES } from '../data/siteData';
import TechLogo from '../components/TechLogo';
import CompanyLogo from '../components/CompanyLogo';

const CORE_SERVICES = [
  {
    id: 'web-app',
    title: 'Web & App Development',
    subtitle: 'High-performing digital products',
    icon: Code2,
    bullets: ['Next.js / React Native', 'Custom Architecture', 'API Integrations', 'Speed Optimization'],
    to: '/services/web',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    subtitle: 'Clean and modern user experiences',
    icon: Palette,
    bullets: ['User Research', 'Figma Prototypes', 'Design Systems', 'Conversion Optimization'],
    to: '/services/ui-ux',
  },
  {
    id: 'ai',
    title: 'AI Automation',
    subtitle: 'Smart automation for growth',
    icon: Cpu,
    bullets: ['LLM Integration', 'Custom Chatbots', 'Predictive Analytics', 'Workflow Automation'],
    to: '/services/ai-ml',
  },
  {
    id: 'seo',
    title: 'Digital Marketing (SEO)',
    subtitle: 'SEO and growth strategies',
    icon: TrendingUp,
    bullets: ['Technical SEO', 'Ad Campaigns', 'Content Strategy', 'Performance Analytics'],
    to: '/services/marketing',
  },
];

const SUCCESS_FEATURES = [
  {
    num: '01',
    title: 'Deliver On Time',
    desc: 'We respect your deadlines. Our agile methodology ensures your products reach the market fast, without compromising on quality or functionality.',
    icon: Clock,
  },
  {
    num: '02',
    title: 'Security',
    desc: 'Uncompromising data protection. We build robust architectures that keep your digital assets and user information safe from day one.',
    icon: Shield,
  },
  {
    num: '03',
    title: 'Flexible Solutions',
    desc: 'Scalable and adaptable technology that grows with your business needs. We design ecosystems that can pivot when you do.',
    icon: Layers,
  },
  {
    num: '04',
    title: 'Affordable Pricing',
    desc: "Premium quality doesn't always mean premium pricing. Get highly competitive rates that deliver exceptional ROI for your business.",
    icon: BadgeDollarSign,
  },
];

export default function Home() {
  const [activeService, setActiveService] = useState(0);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Web' | 'Web App' | 'Mobile' | 'AI'>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const CurrentIcon = CORE_SERVICES[activeService].icon;

  return (
    <div className="relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[160px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-rose-200/40 blur-[160px]" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6 sm:space-y-7"
            >
              <div className="badge-orange">
                <Sparkles className="w-3.5 h-3.5" />
                Premium Digital Agency
              </div>

              <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] sm:leading-[1.05] text-slate-900">
                Websites That <br />
                <span className="gradient-text">Grow Your Business</span>
              </h1>

              <p className="text-base sm:text-xl text-slate-600 max-w-xl leading-relaxed">
                A digital agency helping brands grow with websites, apps, and AI solutions.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <Link to="/contact" className="btn-primary w-full sm:w-auto">
                  Book Free Call
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/services" className="btn-outline w-full sm:w-auto">
                  Our Services
                </Link>
                <a
                  href="https://wa.me/917977467739"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-sm font-semibold hover:bg-emerald-100 transition-colors w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> 10+ Projects Delivered
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Fast Delivery
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Client Satisfaction
                </span>
              </div>
            </motion.div>

            {/* Right Interactive Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl glass p-4 sm:p-6 shadow-2xl border border-slate-200/80">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">dashboard.exe</span>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-2xl bg-slate-50 border border-slate-200 p-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">Project ROI</p>
                    <p className="font-display font-black text-3xl text-slate-900 mt-1">+240.5%</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold tracking-wider">
                    BOOST
                  </span>
                </div>

                <div className="mt-5 rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 p-4 sm:p-5 font-mono text-[11px] sm:text-sm leading-relaxed overflow-x-auto">
                  <div>
                    <span className="text-purple-400">export function</span>{' '}
                    <span className="text-sky-400">scale</span>() {'{'}
                  </div>
                  <div className="pl-4">
                    <span className="text-purple-400">const</span> metrics ={' '}
                    <span className="text-purple-400">await</span> get();
                  </div>
                  <div className="pl-4">
                    <span className="text-purple-400">if</span> (metrics.load &gt;{' '}
                    <span className="text-amber-400">0.8</span>) {'{'}
                  </div>
                  <div className="pl-8 text-emerald-400">deployNode(Region.GLOBAL);</div>
                  <div className="pl-4">{'}'}</div>
                  <div>{'}'}</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tech Stack Marquee */}
      <section className="relative z-10 py-10 border-y border-slate-200 bg-white overflow-hidden space-y-4">
        <div className="animate-marquee gap-4">
          {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
            <div
              key={`m1-${idx}`}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 whitespace-nowrap"
            >
              <TechLogo name={tech.name} className="w-4 h-4 shrink-0" />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
        <div className="animate-marquee-reverse gap-4">
          {[...TECH_STACK.slice().reverse(), ...TECH_STACK.slice().reverse()].map((tech, idx) => (
            <div
              key={`m2-${idx}`}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 whitespace-nowrap"
            >
              <TechLogo name={tech.name} className="w-4 h-4 shrink-0" />
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Core Services Section */}
      <section className="section-padding relative z-10">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
            <div className="badge-orange mb-4">Our Expertise</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900">
              Our Core <span className="gradient-text">Services</span>
            </h2>
            <p className="text-slate-600 mt-4 text-base sm:text-lg">
              We build, design, and grow digital products that drive real business results.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Active Service Showcase */}
            <div className="lg:col-span-7 rounded-3xl glass p-6 sm:p-8 md:p-10 border border-slate-200">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                <CurrentIcon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-2">
                {CORE_SERVICES[activeService].title}
              </h3>
              <p className="text-slate-600 text-lg mb-8">
                {CORE_SERVICES[activeService].subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {CORE_SERVICES[activeService].bullets.map((b) => (
                  <div
                    key={b}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <Link to={CORE_SERVICES[activeService].to} className="btn-primary">
                Explore Service
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Selector Tabs */}
            <div className="lg:col-span-5 space-y-4">
              {CORE_SERVICES.map((srv, idx) => {
                const Icon = srv.icon;
                const isSelected = idx === activeService;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setActiveService(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center gap-4 ${
                      isSelected
                        ? 'bg-primary/5 border-primary/40 shadow-md'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-primary text-white' : 'bg-slate-100 text-primary'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg text-slate-900">{srv.title}</h4>
                      <p className="text-sm text-slate-500">{srv.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Features That Drive Success */}
      <section className="section-padding relative z-10 border-t border-slate-200 bg-slate-100/60">
        <div className="container-custom">
          <div className="max-w-2xl mb-10 md:mb-16">
            <div className="badge-orange mb-4">IT Solutions</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900">
              Features That <span className="gradient-text">Drive Success.</span>
            </h2>
            <p className="text-slate-600 mt-4 text-lg">
              We engineer digital ecosystems that define industry standards and provide measurable value
              to your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUCCESS_FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.num}
                  className="rounded-3xl glass p-7 border border-slate-200 hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display font-black text-3xl text-slate-300 group-hover:text-primary/60 transition-colors">
                      {f.num}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-3">{f.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trusted Clients Logo Marquee */}
      <section className="section-padding relative z-10 overflow-hidden border-t border-slate-200 bg-white">
        <div className="container-custom mb-10">
          <div className="text-center max-w-2xl mx-auto">
            <div className="badge-orange mb-4">
              <Building2 className="w-3.5 h-3.5" />
              Trusted Clients
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900">
              Brands That <span className="gradient-text">Trust Us</span>
            </h2>
          </div>
        </div>

        <div className="space-y-4 py-2">
          <div className="animate-marquee gap-4">
            {[...COMPANIES, ...COMPANIES].map((company, idx) => (
              <div
                key={`c1-${idx}`}
                className="group flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary/40 hover:bg-white hover:shadow-md transition-all min-w-[250px]"
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform ${company.accentBg} ${company.accentText}`}
                >
                  <CompanyLogo id={company.id} className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-base text-slate-900 leading-tight">
                    {company.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">{company.industry}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-marquee-reverse gap-4">
            {[...COMPANIES.slice().reverse(), ...COMPANIES.slice().reverse()].map(
              (company, idx) => (
                <div
                  key={`c2-${idx}`}
                  className="group flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-primary/40 hover:bg-white hover:shadow-md transition-all min-w-[250px]"
                >
                  <div
                    className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform ${company.accentBg} ${company.accentText}`}
                  >
                    <CompanyLogo id={company.id} className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-base text-slate-900 leading-tight">
                      {company.name}
                    </div>
                    <div className="text-xs font-medium text-primary mt-0.5">{company.impact}</div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="section-padding relative z-10">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="badge-orange mb-4">Our Selected Work</div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900">
                Projects That <span className="gradient-text">Define Excellence</span>
              </h2>
            </div>
            <Link to="/portfolio" className="btn-outline">
              View All Case Studies
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-3 mb-10">
            {(['All', 'Web', 'Web App', 'Mobile', 'AI'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-3xl glass p-12 text-center text-slate-600">
              No projects in this category yet — check out All projects or contact us for custom mobile builds.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group rounded-3xl glass border border-slate-200 overflow-hidden flex flex-col hover:border-primary/40 transition-all"
                >
                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-xs font-semibold text-slate-900">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display font-bold text-2xl text-slate-900 mb-4">
                      {project.title}
                    </h3>

                    <div className="space-y-3 text-sm mb-6 flex-1">
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-1">
                          The Problem
                        </span>
                        <p className="text-slate-600">{project.problem}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
                          The Solution
                        </span>
                        <p className="text-slate-600">{project.solution}</p>
                      </div>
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
              <div className="badge-orange">Available for New Projects</div>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-slate-900">
                Ready to Build Something <span className="gradient-text">Extraordinary?</span>
              </h2>
              <p className="text-slate-600 text-lg">
                Let&apos;s turn your vision into reality. We partner with ambitious brands to create
                digital experiences that perform.
              </p>
              <div className="pt-2">
                <Link to="/contact" className="btn-primary">
                  Book Free Call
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
