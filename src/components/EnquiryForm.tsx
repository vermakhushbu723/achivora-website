import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from '@/constants/site';
import { submitForm, type ApiError } from '@/lib/api';
import { trackLead } from '@/lib/analytics';

const FIELD =
  'w-full h-12 px-4 rounded-xl bg-input-bg border border-border text-text-main placeholder:text-text-hint focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors';

/**
 * The single enquiry form used on the home page, the contact page and every
 * service/solution page. Fields follow the marketing brief: name and a
 * 10-digit mobile are required; service is a required dropdown; budget and
 * message are optional.
 *
 * On submit it saves the lead (the server also alerts the team on WhatsApp),
 * fires the Meta Pixel + GA4 lead events, then sends the visitor to
 * `/thank-you`. A hidden honeypot field blocks the simplest bots.
 */
export default function EnquiryForm({ source = 'enquiry-form' }: { source?: string }) {
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [serviceChoice, setServiceChoice] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const phoneDigits = String(data.get('phone') ?? '').replace(/\D/g, '');
    if (phoneDigits.length !== 10) {
      toast.error('Please enter a valid 10-digit mobile number.');
      return;
    }

    const choice = String(data.get('service') ?? '');
    const custom = String(data.get('serviceOther') ?? '').trim();
    if (choice === 'Other' && !custom) {
      toast.error('Please type the service you need.');
      return;
    }
    const service = choice === 'Other' ? custom : choice;
    const budget = String(data.get('budget') ?? '');
    setSending(true);

    try {
      await submitForm('enquiry', {
        name: data.get('name'),
        phone: data.get('phone'),
        service,
        budget,
        brief: data.get('message'),
        company: data.get('company'), // honeypot
      });

      // Lead captured — tell the ad platforms before we leave the page.
      trackLead({ service, budget, source });
      form.reset();
      navigate({ to: '/thank-you' });
    } catch (err) {
      const { message, fields } = err as ApiError;
      toast.error(fields ? Object.values(fields)[0] : message);
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="surface-card p-5 sm:p-5 space-y-4">
      {/* Honeypot: hidden from real users, catnip for bots. */}
      <div className="absolute w-px h-px overflow-hidden -left-[9999px]" aria-hidden="true">
        <label htmlFor="ef-company">Company</label>
        <input id="ef-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ef-name" className="block text-sm font-semibold text-text-main mb-2">
            Name <span className="text-error">*</span>
          </label>
          <input id="ef-name" name="name" required placeholder="Your full name" className={FIELD} />
        </div>
        <div>
          <label htmlFor="ef-phone" className="block text-sm font-semibold text-text-main mb-2">
            Phone <span className="text-error">*</span>
          </label>
          <input
            id="ef-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            required
            maxLength={10}
            pattern="[6-9][0-9]{9}"
            title="Enter a 10-digit mobile number"
            placeholder="10-digit mobile number"
            className={FIELD}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ef-service" className="block text-sm font-semibold text-text-main mb-2">
            Service <span className="text-error">*</span>
          </label>
          <select
            id="ef-service"
            name="service"
            required
            value={serviceChoice}
            onChange={(e) => setServiceChoice(e.target.value)}
            className={`${FIELD} cursor-pointer`}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option === 'Other' ? 'Other (type your own)' : option}
              </option>
            ))}
          </select>
          {serviceChoice === 'Other' && (
            <input
              id="ef-service-other"
              name="serviceOther"
              required
              placeholder="Which service do you need?"
              className={`${FIELD} mt-3`}
            />
          )}
        </div>
        <div>
          <label htmlFor="ef-budget" className="block text-sm font-semibold text-text-main mb-2">
            Budget
          </label>
          <select id="ef-budget" name="budget" defaultValue="" className={`${FIELD} cursor-pointer`}>
            <option value="">Select a range (optional)</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="ef-message" className="block text-sm font-semibold text-text-main mb-2">
          Message
        </label>
        <textarea
          id="ef-message"
          name="message"
          rows={5}
          placeholder="Tell us what you are building and what success looks like…"
          className={`${FIELD} h-auto py-3 resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="btn-primary w-full text-base py-3.5 disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {sending ? 'Sending…' : 'Submit Enquiry'}
        <Send className="h-5 w-5" />
      </button>
    </form>
  );
}
