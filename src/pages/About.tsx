import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target, Heart, Lightbulb, Shield, MapPin, MessageCircle, Mail, ArrowRight } from 'lucide-react';

const STATS = [
  { value: '20+', label: 'Projects' },
  { value: '20+', label: 'Clients' },
  { value: '2+', label: 'Years' },
  { value: '8+', label: 'Team' },
];

const PILLARS = [
  {
    title: 'Mission-Driven',
    desc: 'Every line of code serves your business goals.',
    icon: Target,
  },
  {
    title: 'Client-First',
    desc: 'Your success is the only metric that matters to us.',
    icon: Heart,
  },
  {
    title: 'Innovation',
    desc: 'We embrace emerging tech to keep you ahead.',
    icon: Lightbulb,
  },
  {
    title: 'Quality',
    desc: 'We ship zero-compromise, production-ready code.',
    icon: Shield,
  },
];

export default function About() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 relative z-10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="badge-orange mb-6">⟹ About VibeTech</div>
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] sm:leading-[1.05] text-slate-900 mb-6">
              We Build Digital Experiences <span className="gradient-text">That Matter</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed mb-8">
              VibeTech is a premium digital agency founded on the belief that great technology should
              be accessible to every ambitious business. We combine design thinking with engineering
              excellence.
            </p>
            <Link to="/contact" className="btn-primary">
              Work With Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl glass border border-slate-200 p-6 sm:p-8 text-center"
              >
                <div className="font-display font-black text-4xl md:text-5xl gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="section-padding relative z-10 border-t border-slate-200 bg-slate-100/60">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
            <div className="badge-orange mb-4">⟹ Our Core Pillars</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900">
              What We <span className="gradient-text">Stand For</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl glass border border-slate-200 p-8 hover:border-primary/40 transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-3 tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="section-padding relative z-10">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
            <div className="badge-orange mb-4">⟹ Global Reach</div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-900">
              Operating <span className="gradient-text">Worldwide</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-3xl glass border border-slate-200 p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900">India</h3>
              <p className="text-slate-500 text-sm">Global Remote Delivery</p>
              <a href="tel:+917977467739" className="block text-primary font-semibold text-sm">
                +91 7977467739
              </a>
            </div>

            <div className="rounded-3xl glass border border-slate-200 p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto text-primary">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900">WhatsApp</h3>
              <p className="text-slate-500 text-sm">Available 24/7 for Inquiry</p>
              <a
                href="https://wa.me/917977467739"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-primary font-semibold text-sm"
              >
                +91 7977467739
              </a>
            </div>

            <div className="rounded-3xl glass border border-slate-200 p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto text-primary">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900">Email</h3>
              <p className="text-slate-500 text-sm">Official Correspondence</p>
              <a
                href="mailto:hello@vibetech.online"
                className="block text-primary font-semibold text-sm"
              >
                hello@vibetech.online
              </a>
            </div>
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
                Ready To <span className="gradient-text">Build The Future?</span>
              </h2>
              <p className="text-slate-600 text-lg">
                We&apos;re always looking for world-class talent to join our mission. Explore our open
                roles or just reach out.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Link to="/contact" className="btn-primary">
                  Join Our Team
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/services" className="btn-outline">
                  View Our Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
