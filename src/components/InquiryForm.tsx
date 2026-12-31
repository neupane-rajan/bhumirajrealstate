'use client';

import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/company';
import { useLanguage } from '@/context/LanguageContext';

interface InquiryFormProps {
  propertyId?: number;
  propertyTitle?: string;
}

export function InquiryForm({ propertyId, propertyTitle }: InquiryFormProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    propertyTitle
      ? `I am interested in "${propertyTitle}". Please share more details.`
      : ''
  );
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, message, propertyId }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to send inquiry');
      }

      setStatus('success');
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong');
    }
  }

  const whatsappText = propertyTitle
    ? `Hello, I am interested in "${propertyTitle}".`
    : 'Hello, I would like to inquire about a property.';

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-[#1f1f1f]">
        {t('Send an Inquiry', 'सोधपुछ पठाउनुहोस्')}
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        {t(
          'No account required. Leave your details and we will contact you.',
          'खाता खोल्नु पर्दैन। आफ्नो विवरण छाड्नुहोस्, हामी सम्पर्क गर्नेछौं।'
        )}
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {t('Your Name *', 'तपाईंको नाम *')}
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('Full name', 'पूरा नाम')}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#1f1f1f] transition focus:border-[#c40016] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {t('Phone / WhatsApp Number *', 'फोन / ह्वाट्सएप नम्बर *')}
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98XXXXXXXX"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#1f1f1f] transition focus:border-[#c40016] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {t('Email (Optional)', 'इमेल (ऐच्छिक)')}
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#1f1f1f] transition focus:border-[#c40016] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">
            {t('Message *', 'सन्देश *')}
          </label>
          <textarea
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t('Write your message...', 'आफ्नो सन्देश लेख्नुहोस्...')}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-[#1f1f1f] transition focus:border-[#c40016] focus:outline-none"
          />
        </div>

        {status === 'success' && (
          <p className="rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-800">
            {t(
              'Thank you! Your inquiry has been sent. We will contact you shortly.',
              'धन्यवाद! तपाईंको सन्देश पठाइएको छ। हामी छिट्टै सम्पर्क गर्नेछौं।'
            )}
          </p>
        )}
        {status === 'error' && (
          <p className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-700">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c40016] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8a000e] disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          {status === 'submitting'
            ? t('Sending...', 'पठाइँदैछ...')
            : t('Send Inquiry', 'सन्देश पठाउनुहोस्')}
        </button>
      </form>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <a
          href={getWhatsAppUrl(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#128c4b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0e723d]"
        >
          <MessageCircle className="h-4 w-4" />
          {t('Chat on WhatsApp', 'ह्वाट्सएपमा कुरा गर्नुहोस्')}
        </a>
      </div>
    </div>
  );
}
