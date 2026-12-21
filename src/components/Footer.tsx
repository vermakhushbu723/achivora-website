import { ArrowRight } from 'lucide-react';
import { Clock, Heart, Mail, MapPin, MessageCircle, Phone } from '@/components/ColorIcon';
import { SiFacebook, SiInstagram, SiLinkedin, SiX, SiYoutube } from 'react-icons/si';
import { useNavigate } from '@tanstack/react-router';
import Logo from './Logo';
import { SITE } from '@/constants/site';
import { MEGA_MENUS } from '@/constants/megaMenu';

const SOCIALS = [
  { Icon: SiYoutube, href: SITE.social.youtube, label: 'YouTube' },
  { Icon: SiX, href: SITE.social.twitter, label: 'X' },
  { Icon: SiLinkedin, href: SITE.social.linkedin, label: 'LinkedIn' },
  { Icon: SiInstagram, href: SITE.social.instagram, label: 'Instagram' },
  { Icon: SiFacebook, href: SITE.social.facebook, label: 'Facebook' },
];

/** Link columns. Services come from the same catalogue as the header menu. */
const COLUMNS = [
  {
    title: 'Services',
    links: [
      ...(MEGA_MENUS[0]?.columns[0]?.links ?? []).slice(0, 6),
      { label: 'All services', path: '/services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', path: '/about' },
      { label: 'Portfolio', path: '/portfolio' },
      { label: 'Careers', path: '/career' },
      { label: 'Blog', path: '/insights' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Business solutions', path: '/solutions' },
      { label: 'Industries', path: '/industries' },
      { label: 'Locations', path: '/locations' },
      { label: 'Web Development in Noida', path: '/locations/web-development-company-in-noida' },
      { label: 'FAQ', path: '/faq' },
    ],
  },
];

/**
 * Footer: brand row with socials, three link columns plus every way to reach
 * us, then the legal bar. The call to action lives in the band just above the
 * footer on each page, so it is not repeated here.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  return (
    <footer className="relative bg-gradient-to-br from-[#0a1430] via-[#0f1f4d] to-[#123a6b] text-white overflow-hidden">
      {/* Brand hairline that travels across the top edge */}
      <div className="footer-beam" aria-hidden="true" />

      {/* Slow drifting wash so the band is never flat */}
      <div className="footer-aurora pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-5">
        {/* Brand row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 pb-7 border-b border-white/10">
          <div>
            <button onClick={() => navigate({ to: '/' })} className="group block">
              <Logo onDark markClassName="h-9 group-hover:scale-105 transition-transform" />
            </button>
            <p className="mt-3 text-[1.35rem] md:text-2xl font-display font-semibold text-white leading-snug max-w-md">
              {SITE.tagline}.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SOCIALS.map(({ Icon, href, label }, i) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{ transitionDelay: `${i * 30}ms` }}
                className="footer-social w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-primary hover:border-primary flex items-center justify-center transition-all duration-200"
              >
                <Icon className="h-4 w-4 text-white" />
              </a>
            ))}
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-8 grid-cols-2 lg:grid-cols-[1fr_0.8fr_0.8fr_1.4fr] py-8 border-b border-white/10">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] font-bold uppercase tracking-[0.12em] text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5 text-sm text-white/70">
                {col.links.map((link) => (
                  <li key={link.path + link.label}>
                    <button
                      onClick={() => navigate({ to: link.path })}
                      className="footer-link text-left hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-[13px] font-bold uppercase tracking-[0.12em] text-white mb-4">Get in touch</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {SITE.phones.map((line) => (
                <li key={line.href}>
                  <a href={line.href} className="footer-link inline-flex items-center gap-2 hover:text-white transition-colors">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-primary-light" /> {line.display}
                  </a>
                </li>
              ))}
              <li>
                <a href={SITE.emailHref} className="footer-link inline-flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-primary-light" /> {SITE.email}
                </a>
              </li>
              {SITE.offices.map((office) => (
                <li key={office.address} className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-primary-light" /> {office.address}
                </li>
              ))}
              <li className="flex items-start gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-primary-light" /> {SITE.businessHours}
              </li>
            </ul>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-gradient text-white text-sm font-semibold hover:brightness-110 transition-all group"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-4">
          <p className="text-white/50 text-xs text-center md:text-left">
            © {currentYear} {SITE.legalName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate({ to: '/terms-conditions' })}
              className="text-white/60 text-xs hover:text-white transition-colors"
            >
              Terms of Service
            </button>
            <button
              onClick={() => navigate({ to: '/privacy-policy' })}
              className="text-white/60 text-xs hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span className="inline-flex items-center gap-1.5 text-white/50 text-xs">
              Made with
              <Heart className="footer-heart h-3 w-3 text-primary" fill="currentColor" />
              in India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
