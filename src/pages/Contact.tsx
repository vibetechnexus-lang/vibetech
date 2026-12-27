import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: '',
    vision: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            <div className="badge-orange mb-6">⟹ Get In Touch</div>
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] sm:leading-[1.05] text-slate-900 mb-6">
              Let&apos;s Build Something <span className="gradient-text">Great</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              Tell us about your project. We&apos;ll get back to you within 48 hours with a tailored
              strategy.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Form */}
            <div className="lg:col-span-7 rounded-3xl glass border border-slate-200 p-6 sm:p-8 md:p-10">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="font-display font-bold text-3xl text-slate-900">
                    Message Received!
                  </h2>
                  <p className="text-slate-600 max-w-md mx-auto">
                    Thank you, {form.name || 'partner'}. Our team will review your project vision and
                    respond within 48 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', service: '', vision: '' });
                    }}
                    className="btn-outline mt-4"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Anton James"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="anton@company.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Service Interested In
                    </label>
                    <select
                      required
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-primary"
                    >
                      <option value="">Select a service...</option>
                      <option value="Website Development">Website Development</option>
                      <option value="E-Commerce Website">E-Commerce Website</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="Maintenance (AMC)">Maintenance (AMC)</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Your Vision
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.vision}
                      onChange={(e) => setForm({ ...form, vision: e.target.value })}
                      placeholder="Tell us about your project goals, timeline, and features..."
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Start Your Project
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Direct Connect */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl glass border border-slate-200 p-8 space-y-6">
                <h2 className="font-display font-bold text-2xl text-slate-900">Direct Connect</h2>

                <div className="space-y-5">
                  <a
                    href="mailto:hello@vibetech.online"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-500">Email Us</p>
                      <p className="text-slate-900 font-semibold group-hover:text-primary transition-colors">
                        hello@vibetech.online
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/917977467739"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-500">
                        Call / WhatsApp
                      </p>
                      <p className="text-slate-900 font-semibold group-hover:text-primary transition-colors">
                        +91 7977467739
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-500">Location</p>
                      <p className="text-slate-900 font-semibold">India (Global Remote Delivery)</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl glass border border-slate-200 p-8 space-y-4">
                <h3 className="font-display font-bold text-xl text-slate-900">
                  Uncompromising Partnership
                </h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    48-hour response guarantee
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    Dedicated project manager
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    Free strategy consultation
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
