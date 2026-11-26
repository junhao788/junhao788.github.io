'use client';
import { useState } from 'react';
import { label, pillDark } from '@/lib/poster';

const field =
  'w-full rounded-[14px] border-2 border-black bg-white px-4 py-3.5 text-[1.05rem] text-black placeholder:text-black/40 focus:outline-none focus:ring-4 focus:ring-black/15';

type Status = 'idle' | 'sending' | 'sent' | 'error';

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
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={`${label} mb-2 block text-[0.65rem]`}>Name</span>
          <input name="name" autoComplete="name" required value={formData.name} onChange={update('name')} className={field} />
        </label>
        <label className="block">
          <span className={`${label} mb-2 block text-[0.65rem]`}>Email</span>
          <input name="email" type="email" autoComplete="email" required value={formData.email} onChange={update('email')} className={field} />
        </label>
      </div>
      <label className="block">
        <span className={`${label} mb-2 block text-[0.65rem]`}>Message</span>
        <textarea
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={update('message')}
          placeholder="Tell me about the role and your team."
          className={`${field} resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`${pillDark} disabled:cursor-not-allowed disabled:opacity-60`}
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status" aria-live="polite" className="text-sm text-black/70">
          {status === 'sent' && 'Message sent. I’ll reply by email.'}
          {status === 'error' && 'The message didn’t go through. Try again, or email me directly.'}
        </p>
      </div>
    </form>
  );
}
