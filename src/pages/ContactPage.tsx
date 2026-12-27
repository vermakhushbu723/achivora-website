import { Send } from 'lucide-react';
import { Mail, Phone, MapPin, Clock, MessageCircle } from '@/components/BrandIcon';
import { Card, CardContent } from '@/components/ui/card';
import { PRICE_NOTE, SITE } from '@/constants/site';
import PageHero from '@/components/PageHero';
import EnquiryForm from '@/components/EnquiryForm';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function ContactPage() {
  usePageMeta({
    title: 'Contact Achivora | Get a Free Consultation',
    description:
      'Call, WhatsApp or write to us from anywhere in India. Get a written estimate within two working days.',
    path: '/contact',
  });

  const contactInfo = [
    { icon: Phone, value: `Call ${SITE.phone}`, link: SITE.phoneHref },
    { icon: MessageCircle, value: `WhatsApp ${SITE.phone}`, link: SITE.whatsapp },
    { icon: Mail, value: SITE.email, link: SITE.emailHref },
    { icon: MapPin, value: SITE.address, link: SITE.mapLink },
    { icon: Clock, value: SITE.businessHours, link: null },
  ];

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Contact Us"
        crumbs={[{ label: 'Contact' }]}
        subtitle={PRICE_NOTE}
      />

      {/* Contact Form and Info */}
      <section className="py-12 bg-surface">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Enquiry Form */}
            <div>
              <Card className="h-full border border-border bg-surface shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-job-tag-bg rounded-xl flex items-center justify-center shadow-card">
                      <Send className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-text-main">
                      Send Us a Message
                    </h2>
                  </div>
                  <EnquiryForm source="contact-page" />
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-text-main mb-5">Reach us directly</h2>
              <ul className="space-y-4">
                {contactInfo.map((info) => (
                  <li key={info.value} className="flex items-start gap-3">
                    <span className="w-10 h-10 bg-job-tag-bg rounded-xl flex items-center justify-center shrink-0">
                      <info.icon className="h-5 w-5 text-primary" />
                    </span>
                    {info.link ? (
                      <a
                        href={info.link}
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="pt-2 text-text-main font-medium hover:text-primary transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="pt-2 text-text-main font-medium">{info.value}</p>
                    )}
                  </li>
                ))}
              </ul>
              <iframe
                title="Map of Sector 62, Noida"
                src={SITE.mapEmbed}
                className="mt-6 w-full h-72 rounded-2xl border border-border"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-primary text-sm font-bold hover:underline">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
