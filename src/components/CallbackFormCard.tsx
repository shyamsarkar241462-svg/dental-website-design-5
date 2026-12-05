'use client';

import { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function CallbackFormCard() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [problem, setProblem] = useState(
    siteConfig.services[0]?.title ?? 'Single-Sitting Painless RCT',
  );

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = `URGENT CALLBACK REQUEST — ${siteConfig.name}\n• Name: ${name.trim() || 'Patient'}\n• Mobile: ${phone.trim() || 'Not provided'}\n• Problem: ${problem}`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      id="callback-form"
      className="shadow-callback overflow-hidden rounded-xl border-2 border-trust-dark bg-canvas"
    >
      <div className="bg-trust-dark px-6 py-4 text-white">
        <p className="font-display text-lg font-bold sm:text-xl">
          Get a Callback in 5 Minutes
        </p>
        <p className="mt-0.5 text-xs text-slate-300">
          Direct desk coordination with {siteConfig.doctor.name}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 p-6">
        <div>
          <label
            htmlFor="callback-name"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted"
          >
            Your Name
          </label>
          <input
            id="callback-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="e.g. Rajesh Sharma"
            className="min-h-[46px] w-full rounded-lg border border-border-crisp bg-band px-3.5 py-2.5 text-base text-ink placeholder:text-gray-500 focus:border-cta focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="callback-phone"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted"
          >
            10-Digit Mobile Number
          </label>
          <input
            id="callback-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
            }}
            placeholder="e.g. 98290XXXXX"
            className="min-h-[46px] w-full rounded-lg border border-border-crisp bg-band px-3.5 py-2.5 text-base text-ink placeholder:text-gray-500 focus:border-cta focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="callback-problem"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted"
          >
            Select Problem / Service
          </label>
          <select
            id="callback-problem"
            name="problem"
            value={problem}
            onChange={(e) => {
              setProblem(e.target.value);
            }}
            className="min-h-[46px] w-full rounded-lg border border-border-crisp bg-band px-3.5 py-2.5 text-base text-ink focus:border-cta focus:bg-white focus:outline-none"
          >
            {siteConfig.services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title} ({service.startsAt})
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-cta px-6 py-4 font-display text-lg font-bold text-white transition-transform active:scale-[0.98] hover:bg-cta-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-trust-dark"
        >
          <span>Book Express Visit</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-xs font-medium text-muted">
          <Lock className="h-3.5 w-3.5 text-safe" aria-hidden="true" />
          100% Spam-Free • Pay Only After Checkup
        </p>
      </form>
    </div>
  );
}
