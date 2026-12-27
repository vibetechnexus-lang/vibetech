export function Privacy() {
  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="container-custom max-w-3xl space-y-6">
        <div className="badge-orange">Legal</div>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-slate-900">
          Privacy <span className="gradient-text">Policy</span>
        </h1>
        <p className="text-slate-600 leading-relaxed">
          VibeTech respects your privacy and is committed to protecting the personal information you
          share with us through our website, contact forms, and project consultations.
        </p>
        <div className="rounded-3xl glass border border-slate-200 p-8 space-y-4 text-sm text-slate-600 leading-relaxed">
          <h2 className="font-display font-bold text-xl text-slate-900">Information We Collect</h2>
          <p>
            We collect only the contact details and project requirements you voluntarily provide when
            requesting an estimate, subscribing to updates, or booking a consultation call.
          </p>
          <h2 className="font-display font-bold text-xl text-slate-900 pt-2">How We Use Data</h2>
          <p>
            Your information is used strictly to communicate regarding your project, deliver
            requested services, and improve our digital offerings. We never sell your data to third
            parties.
          </p>
          <h2 className="font-display font-bold text-xl text-slate-900 pt-2">Contact</h2>
          <p>
            For any privacy inquiries, contact us at{' '}
            <a href="mailto:hello@vibetech.online" className="text-primary underline">
              hello@vibetech.online
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export function Terms() {
  return (
    <div className="pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="container-custom max-w-3xl space-y-6">
        <div className="badge-orange">Legal</div>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-slate-900">
          Terms &amp; <span className="gradient-text">Conditions</span>
        </h1>
        <p className="text-slate-600 leading-relaxed">
          By accessing and using the VibeTech website and services, you agree to the following terms
          and conditions.
        </p>
        <div className="rounded-3xl glass border border-slate-200 p-8 space-y-4 text-sm text-slate-600 leading-relaxed">
          <h2 className="font-display font-bold text-xl text-slate-900">Project Estimates</h2>
          <p>
            Estimates generated through our online calculator are indicative scoping ranges. Final
            pricing and timelines are confirmed in a formal Statement of Work after discovery.
          </p>
          <h2 className="font-display font-bold text-xl text-slate-900 pt-2">Intellectual Property</h2>
          <p>
            Upon full payment of agreed milestones, all custom deliverables and source code created
            specifically for your project transfer to your ownership as outlined in our agreement.
          </p>
          <h2 className="font-display font-bold text-xl text-slate-900 pt-2">Support &amp; Contact</h2>
          <p>
            Questions regarding these terms may be sent to{' '}
            <a href="mailto:hello@vibetech.online" className="text-primary underline">
              hello@vibetech.online
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
