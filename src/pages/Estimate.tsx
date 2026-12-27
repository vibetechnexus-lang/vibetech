import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft, Calculator } from 'lucide-react';

const SERVICE_OPTIONS = [
  { id: 'web', label: 'Website Development', price: 25000 },
  { id: 'ecommerce', label: 'E-Commerce Website', price: 45000 },
  { id: 'app', label: 'Mobile App Development', price: 75000 },
  { id: 'amc', label: 'Annual Maintenance', price: 15000 },
];

const COMPLEXITY_OPTIONS = [
  { id: 'mvp', label: 'MVP / Starter', multiplier: 1, desc: 'Core features, clean design, fast launch' },
  { id: 'growth', label: 'Growth / Standard', multiplier: 1.5, desc: 'Custom UI, integrations & admin dashboard' },
  { id: 'enterprise', label: 'Enterprise / Scale', multiplier: 2.2, desc: 'High availability, AI/ML, custom architecture' },
];

const TIMELINE_OPTIONS = [
  { id: 'standard', label: 'Standard (4–8 Weeks)', multiplier: 1 },
  { id: 'accelerated', label: 'Accelerated (2–4 Weeks)', multiplier: 1.25 },
  { id: 'urgent', label: 'Priority Sprint (< 2 Weeks)', multiplier: 1.5 },
];

export default function Estimate() {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(['web']);
  const [complexity, setComplexity] = useState('growth');
  const [timeline, setTimeline] = useState('standard');

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseSum = SERVICE_OPTIONS.filter((s) => selectedServices.includes(s.id)).reduce(
    (sum, s) => sum + s.price,
    0
  );
  const compMult = COMPLEXITY_OPTIONS.find((c) => c.id === complexity)?.multiplier ?? 1;
  const timeMult = TIMELINE_OPTIONS.find((t) => t.id === timeline)?.multiplier ?? 1;
  const estimatedTotal = Math.round(baseSum * compMult * timeMult);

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
            <div className="badge-orange mb-6">Instant Pricing Engine</div>
            <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] sm:leading-[1.05] text-slate-900 mb-6">
              Build Your <span className="gradient-text">Estimate</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              Select the services you need, define the complexity, and set your timeline to get an
              instant approximation of your project&apos;s investment.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Estimator Card */}
            <div className="lg:col-span-8 rounded-3xl glass border border-slate-200 p-6 sm:p-8 md:p-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-6 border-b border-slate-200">
                <div>
                  <h2 className="font-display font-bold text-2xl text-slate-900">Project Estimator</h2>
                  <p className="text-sm text-slate-500">
                    Get an instant, customized cost estimation.
                  </p>
                </div>
                <span className="self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary">
                  Step {step} of 3
                </span>
              </div>

              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-900">
                      1. What services do you need?
                    </h3>
                    <p className="text-sm text-slate-500">(Select all that apply)</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SERVICE_OPTIONS.map((srv) => {
                      const active = selectedServices.includes(srv.id);
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => toggleService(srv.id)}
                          className={`p-5 rounded-2xl border text-left transition-all flex items-center justify-between ${
                            active
                              ? 'bg-primary/5 border-primary text-slate-900 shadow-sm'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span className="font-semibold">{srv.label}</span>
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 ${
                              active
                                ? 'bg-primary border-primary text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-900">
                      2. Define project complexity
                    </h3>
                    <p className="text-sm text-slate-500">
                      Choose the scope that best matches your vision.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {COMPLEXITY_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setComplexity(opt.id)}
                        className={`w-full p-5 rounded-2xl border text-left transition-all ${
                          complexity === opt.id
                            ? 'bg-primary/5 border-primary text-slate-900 shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <div className="font-bold text-lg">{opt.label}</div>
                        <div className="text-sm text-slate-500 mt-1">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display font-bold text-xl text-slate-900">
                      3. Desired delivery timeline
                    </h3>
                    <p className="text-sm text-slate-500">
                      Select how fast you want to launch.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {TIMELINE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTimeline(opt.id)}
                        className={`w-full p-5 rounded-2xl border text-left transition-all ${
                          timeline === opt.id
                            ? 'bg-primary/5 border-primary text-slate-900 shadow-sm'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <div className="font-bold text-lg">{opt.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 mt-10 pt-6 border-t border-slate-200">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="btn-outline disabled:opacity-40 disabled:pointer-events-none"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    disabled={selectedServices.length === 0}
                    onClick={() => setStep((s) => Math.min(3, s + 1))}
                    className="btn-primary disabled:opacity-40"
                  >
                    Next Step
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <Link to="/contact" className="btn-primary">
                    Lock This Estimate
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>

            {/* Live Summary + Info */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl glass border border-primary/25 p-7">
                <div className="flex items-center gap-3 mb-4">
                  <Calculator className="w-5 h-5 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    Estimated Investment
                  </span>
                </div>
                <div className="font-display font-black text-4xl gradient-text">
                  ₹{estimatedTotal.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Approximate scoping range based on {selectedServices.length} selected service(s).
                </p>
              </div>

              <div className="rounded-3xl glass border border-slate-200 p-7 space-y-3">
                <h3 className="font-display font-bold text-lg text-slate-900">Is this a final quote?</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  No, these estimates are strictly for scoping purposes. Every custom software project
                  has unique nuances. We provide a binding quote after our Discovery Phase.
                </p>
              </div>

              <div className="rounded-3xl glass border border-slate-200 p-7 space-y-4">
                <h3 className="font-display font-bold text-lg text-slate-900">Not sure what you need?</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  That&apos;s exactly what we&apos;re here for. We offer free consultation calls to
                  help define your architecture and requirements.
                </p>
                <Link to="/contact" className="btn-outline w-full text-center">
                  Book a Strategy Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
