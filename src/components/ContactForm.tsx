'use client';
import { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full border-0 border-b border-ink/25 bg-transparent px-0 py-2.5 text-[1.05rem] text-ink placeholder:text-ink/35 transition-colors focus:border-klein focus:outline-none focus:ring-0';
const fieldLabel = 'block font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '3abcc26e-6e22-4f42-bd66-89e5d80bc52c',
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Inquiry from ${formData.name}`,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setStatus('sent');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const update = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [key]: e.target.value });
    if (status !== 'sending') setStatus('idle');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 [@media(max-height:700px)]:space-y-3">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={fieldLabel}>Name</span>
          <input name="name" autoComplete="name" required value={formData.name} onChange={update('name')} className={field} />
        </label>
        <label className="block">
          <span className={fieldLabel}>Email</span>
          <input name="email" type="email" autoComplete="email" required value={formData.email} onChange={update('email')} className={field} />
        </label>
      </div>
      <label className="block">
        <span className={fieldLabel}>Message</span>
        <textarea
          name="message"
          rows={2}
          required
          value={formData.message}
          onChange={update('message')}
          placeholder="Tell me about the role and your team."
          className={`${field} resize-none`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex h-11 items-center bg-klein px-6 font-semibold text-white transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-ink/70">
          {status === 'sent' && 'Message sent. I’ll reply by email.'}
          {status === 'error' && 'The message didn’t go through. Try again, or email me directly.'}
        </p>
      </div>
    </form>
  );
}
