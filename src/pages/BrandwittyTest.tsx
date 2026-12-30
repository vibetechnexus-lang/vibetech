import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Star,
  Globe,
  Smartphone,
  Cpu,
  Palette,
  Award,
  TrendingUp,
  CheckCircle2,
  Quote,
  Sparkles,
} from 'lucide-react';
import { COMPANIES, PROJECTS } from '../data/siteData';
import CompanyLogo from '../components/CompanyLogo';

const SERVICE_PILLARS = [
  {
    tag: 'WEB DEVELOPMENT',
    title: 'Websites & SaaS',
    desc: 'Lightning-fast Next.js and React platforms engineered to rank on Google and convert visitors.',
    icon: Globe,
    color: 'bg-blue-50 text-blue-600 border-blue-200',
    to: '/services/web',
  },
  {
    tag: 'MOBILE APPS',
    title: 'iOS & Android Apps',
    desc: 'Cross-platform React Native & native mobile experiences built for retention and scale.',
    icon: Smartphone,
    color: 'bg-rose-50 text-primary border-rose-200',
    to: '/services/app',
  },
  {
    tag: 'AI & AUTOMATION',
    title: 'AI & ML Solutions',
    desc: 'Custom LLM agents, predictive analytics, and smart workflows that cut manual overhead.',
    icon: Cpu,
    color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    to: '/services/ai-ml',
  },
  {
    tag: 'DESIGN & GROWTH',
    title: 'UI/UX & Marketing',
    desc: 'Conversion-focused Figma systems, technical SEO, and data-driven growth campaigns.',
    icon: Palette,
    color: 'bg-amber-50 text-amber-600 border-amber-200',
    to: '/services/ui-ux',
  },
];

const TRACK_RECORD = [
  {
    title: 'Production-Ready Engineering',
    desc: 'We ship clean, scalable TypeScript, React, and cloud-native architectures built for long-term growth.',
  },
  {
    title: 'Cross-Industry Expertise',
    desc: 'We have delivered digital products across E-Commerce, Food & Beverage, FinTech, HealthTech, and SaaS.',
  },
  {
    title: '98% Client Retention Rate',
    desc: 'Our transparent sprints, 48-hour support, and AMC plans keep partners working with us year after year.',
  },
  {
    title: 'Measurable Business ROI',
    desc: 'Every design and feature is tied to real metrics — higher conversion rates, faster load times, and revenue.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'VibeTech transformed our online ordering flow. Within two months of launch, our digital orders grew by 180% with zero downtime.',
    author: 'Rohan Mehta',
    role: 'Founder, Dessi Chaska',
  },
  {
    quote:
      'Their attention to UI/UX detail and Lighthouse speed optimization helped us triple our storefront conversion rate.',
    author: 'Karan Kapoor',
    role: 'Director, Stepper Footwear',
  },
  {
    quote:
      'From architecture to AI face-recognition deployment, VibeTech delivered ahead of schedule with rock-solid reliability.',
    author: 'Sneha Nair',
    role: 'Product Lead, AttendanceIO',
  },
];

export default function BrandwittyTest() {
  return (
    <div className="bg-[#F8FAFC] text-slate-900 overflow-hidden">
      {/* Preview Banner */}
      <div className="pt-20 sm:pt-24 bg-[#051B35] text-white text-center py-2.5 px-4 text-xs sm:text-sm font-medium">
        BrandWitty-Style Layout Preview for <span className="font-bold text-amber-400">VibeTech</span>{' '}
        —{' '}
        <Link to="/" className="underline hover:text-amber-300">
          Back to Main Home
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC]">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Digital Engineering &amp; Growth Agency
              </span>

              <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-[#051B35]">
                Your Digital Growth Story{' '}
                <span className="gradient-text">Starts Now!</span>
              </h1>

              <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                A full-suite digital agency helping ambitious brands scale with high-converting
                websites, mobile apps, and AI solutions.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
                <Link to="/contact" className="btn-primary w-full sm:w-auto">
                  Discuss Your Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/917977467739"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  Chat With An Expert
                </a>
              </div>

              {/* Rating & Trust Bar */}
              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-sm text-slate-600">
                <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span>4.9/5 Client Rating</span>
                </div>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span className="font-medium">20+ Partner Brands</span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span className="font-medium">150+ Successful Deployments</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trusted Partners Strip */}
      <section className="py-10 bg-white border-y border-slate-200 overflow-hidden">
        <div className="container-custom mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            Trusted Partners Across Industries
          </p>
        </div>
        <div className="animate-marquee gap-4">
          {[...COMPANIES, ...COMPANIES].map((company, idx) => (
            <div
              key={`bw-c-${idx}`}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 min-w-[220px]"
            >
              <div
                className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${company.accentBg} ${company.accentText}`}
              >
                <CompanyLogo id={company.id} className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-sm text-slate-900">{company.name}</div>
                <div className="text-[11px] text-slate-500">{company.industry}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Everything Starts With a Plan + 4 Colorful Service Pillars */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-6 space-y-4">
              <span className="badge-orange">What We Do</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#051B35] leading-tight">
                Everything Starts With A <span className="gradient-text">Digital Plan</span>
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                We love to design &amp; develop high-impact digital products! Whether you need a
                flagship web platform, mobile app, or AI automation, we align engineering with
                measurable growth.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_PILLARS.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.tag}
                  to={srv.to}
                  className="group rounded-3xl bg-white border border-slate-200 p-7 hover:border-primary/40 hover:shadow-lg transition-all flex flex-col"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-5 ${srv.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                    {srv.tag}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#051B35] mb-2 group-hover:text-primary transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">{srv.desc}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* From Big Thinking to Solid Execution */}
      <section className="section-padding bg-white border-y border-slate-200">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="badge-orange mb-3">Why VibeTech</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#051B35]">
              From Big Thinking to <span className="gradient-text">Solid Execution</span>
            </h2>
          </div>

          {/* 3 Highlight Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-lg text-[#051B35]">
                  Modern Stack Experts
                </div>
                <div className="text-sm text-slate-500">Next.js, React Native &amp; Cloud</div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-lg text-[#051B35]">
                  Up to 3x Conversion Lift
                </div>
                <div className="text-sm text-slate-500">Speed &amp; UX engineered for ROI</div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-primary flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-lg text-[#051B35]">
                  48-Hour Response SLA
                </div>
                <div className="text-sm text-slate-500">Dedicated engineering partnership</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TRACK_RECORD.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 flex items-start gap-4"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-display font-bold text-lg text-[#051B35] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Impact Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="badge-orange mb-3">Case Studies</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-[#051B35]">
                See The <span className="gradient-text">Success Stories</span>
              </h2>
            </div>
            <Link to="/portfolio" className="btn-outline">
              View All Case Studies
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.slice(0, 3).map((project) => (
              <div
                key={project.id}
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="h-48 overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                    {project.category}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#051B35] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 flex-1">{project.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white border-t border-slate-200">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="badge-orange mb-3">Client Love</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#051B35]">
              What Clients Say About <span className="gradient-text">VibeTech</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="rounded-3xl bg-[#F8FAFC] border border-slate-200 p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-8 h-8 text-primary/30 mb-4" />
                  <p className="text-sm text-slate-700 leading-relaxed mb-6">{t.quote}</p>
                </div>
                <div>
                  <div className="font-display font-bold text-slate-900">{t.author}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Navy Conversion Banner */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="rounded-3xl bg-[#051B35] text-white p-8 sm:p-12 md:p-16 text-center relative overflow-hidden">
            <div className="max-w-2xl mx-auto space-y-6 relative z-10">
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl">
                Have Any Project? Let&apos;s Talk &amp; Grow Your Business
              </h2>
              <p className="text-slate-300 text-base sm:text-lg">
                Get a free strategy call or instant project estimate tailored to your goals.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link to="/contact" className="btn-primary w-full sm:w-auto">
                  Book Free Strategy Call
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/estimate"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-white/25 text-white font-semibold hover:bg-white/10 transition-colors w-full sm:w-auto"
                >
                  Get Instant Estimate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
