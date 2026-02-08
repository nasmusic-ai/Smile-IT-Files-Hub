
import React from 'react';
import { DEPLOYMENT_STEPS } from '../constants';

const Docs: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto animate-fadeIn pb-12">
      <header className="mb-12">
        <div className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
          Tech Docs
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tighter">The Production Pipeline</h2>
        <p className="text-base md:text-xl text-slate-600 leading-relaxed max-w-2xl">
          Modern infrastructure relies on automated workflows. This guide breaks down the architecture of the Smile IT CI/CD environment.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-16">
        <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-xl mb-6 font-bold">
            GH
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-900">Distributed Version Control</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            GitHub acts as the project source of truth. Every line of code is tracked, peer-reviewed, and stored in a decentralized audit trail.
          </p>
        </div>

        <div className="p-6 md:p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center text-xl mb-6 font-bold">
            ▲
          </div>
          <h3 className="text-xl font-bold mb-3 text-slate-900">Edge Compute Hosting</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Vercel manages our edge deployments. It builds, scales, and serves the hub globally, ensuring sub-second load times regardless of geolocation.
          </p>
        </div>
      </section>

      <section className="mb-16">
        <h3 className="text-2xl font-black mb-10 text-slate-900 uppercase tracking-tighter border-l-4 border-indigo-600 pl-4">Deployment Protocol</h3>
        <div className="space-y-12">
          {DEPLOYMENT_STEPS.map((step, idx) => (
            <div key={idx} className="relative pl-12 md:pl-16">
              <div className="absolute left-0 top-0 w-8 h-8 md:w-10 md:h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm md:text-base shadow-lg shadow-indigo-100">
                {idx + 1}
              </div>
              <h4 className="text-xl font-bold mb-3 text-slate-900">{step.title}</h4>
              <p className="text-slate-600 mb-6 text-sm md:text-base leading-relaxed">{step.description}</p>
              {step.code && (
                <div className="relative group">
                   <div className="absolute -inset-0.5 bg-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                  <pre className="relative bg-slate-900 text-slate-200 p-5 md:p-6 rounded-2xl text-[12px] md:text-sm font-mono overflow-x-auto border border-slate-800 shadow-2xl">
                    {step.code}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <h3 className="text-2xl md:text-3xl font-black mb-8 relative z-10 tracking-tight">Production Hardening</h3>
        <ul className="space-y-6 relative z-10">
          {[
            { title: "Stateless Environments", desc: "Never hardcode secrets. Always utilize Platform Environment Variables for API keys." },
            { title: "Atomic Branches", desc: "Use feature branches. Protect the main branch with mandatory CI status checks." },
            { title: "Static Type Checking", desc: "Leverage TypeScript for compile-time safety and deep code intellisense." },
            { title: "Responsive Fluidity", desc: "Design for touch-first interaction on mobile while maintaining power-user utility on desktop." }
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-4">
              <div className="mt-1 w-5 h-5 rounded-full bg-indigo-400/20 flex items-center justify-center text-indigo-300 text-xs shrink-0">✓</div>
              <div>
                <span className="font-bold text-indigo-300 block mb-1 text-sm md:text-base">{item.title}</span>
                <span className="text-indigo-100/70 text-xs md:text-sm leading-relaxed">{item.desc}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Docs;
