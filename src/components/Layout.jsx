import React, { useState, useEffect, useRef } from 'react';
import { SITE, GROUPS, PROCESS, SOCIAL, THUMBTACK } from '../content/site.js';
import { SERVICES, CORE_SERVICES, AREAS, AREA_REGIONS } from '../content/pages.js';
import { track } from '../track.js';

const NAV_LINKS = [
  { label: 'Services', href: GROUPS.residential.path },
  { label: 'Design-Build', href: '/design-build/' },
  { label: 'Service Areas', href: '/service-areas/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Insights', href: '/insights/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

const SOCIAL_ICONS = {
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.25H3zM9.5 9.75h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13v5.64h-4v-5c0-1.19-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21H9.5z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.4" cy="6.6" r="1.3" />
    </>
  ),
  x: (
    <path transform="translate(2.4 2.4) scale(0.8)" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  ),
  thumbtack: (
    <path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z" />
  ),
  facebook: (
    <path d="M13.5 21v-7.6h2.56l.38-2.97H13.5V8.53c0-.86.24-1.45 1.47-1.45h1.57V4.43c-.27-.04-1.2-.12-2.29-.12-2.27 0-3.82 1.38-3.82 3.93v2.19H7.87v2.97h2.56V21z" />
  ),
};

// The stacked wordmark: STANDARD, a brass rule, BUILDING, on forest green.
export function Wordmark({ className = '' }) {
  return (
    <span className={`wordmark ${className}`.trim()} aria-hidden="true">
      <span className="wordmark__top">STANDARD</span>
      <span className="wordmark__rule" />
      <span className="wordmark__bottom">BUILDING</span>
    </span>
  );
}

// Line icons for the service cards, keyed by the service slug.
const ICON_PATHS = {
  'whole-home-remodels': 'M3 11 12 4l9 7v9H3z M9 20v-6h6v6',
  'kitchen-remodeling': 'M3 10h18v10H3z M3 14h18 M7 6.5h3 M14 6.5h3 M8 17h2 M14 17h2',
  'bathroom-remodeling': 'M3 12h18v2.5a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 14.5z M6 12V6.5a2.5 2.5 0 0 1 5 0 M7 19l-1 2 M17 19l1 2',
  'basement-finishing': 'M3 20h5v-4h4v-4h4V8h5 M3 4h18',
  'home-additions': 'M3 11l7-6 7 6v9H3z M19 2v6 M16 5h6 M8 20v-5h4v5',
  'custom-homes': 'M2 20l6-9 4 5 3-4 7 8z M15 7a2 2 0 1 0 0-.01',
  'garages-adus': 'M3 10l9-6 9 6v10H3z M7 20v-7h10v7 M7 16h10',
  'decks-outdoor-living': 'M3 8h18 M3 12h18 M3 16h18 M5 8v12 M19 8v12 M12 8v8',
  'architectural-design-permitting': 'M3 4h18v16H3z M3 9h18 M8 9v11 M12 13h5 M12 16h3',
  exteriors: 'M5 3h14v18H5z M12 3v18 M5 12h14',
  flooring: 'M3 3h18v18H3z M3 9h18 M3 15h18 M9 3v6 M15 9v6 M7 15v6',
  'painting-drywall-trim': 'M4 3h13v6H4z M17 6h3v5h-8v3 M11 14h2v7h-2z',
  concrete: 'M3 13h8v7H3z M13 13h8v7h-8z M8 6h8v7H8z',
  'handyman-punch-list': 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
};

export function ServiceIcon({ slug }) {
  const d = ICON_PATHS[slug] || ICON_PATHS['whole-home-remodels'];
  return (
    <svg className="icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

export function SocialLinks({ className = '' }) {
  return (
    <ul className={`social ${className}`.trim()} aria-label="Standard Building Company on social media">
      {SOCIAL.map((s) => (
        <li key={s.key}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Standard Building Company on ${s.name}`}
            title={s.name}
            onClick={() => track('social_click', { network: s.key, link_url: s.url })}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false">
              {SOCIAL_ICONS[s.key]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return scrolled;
}

export function Nav({ solid = false, current = '' }) {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={`nav${scrolled || solid ? ' nav--scrolled' : ''}`} aria-label="Main">
      <a href="/" className="nav__logo" aria-label="Standard Building Company home">
        <Wordmark />
        <span className="nav__logo-sub">Residential design-build<br />Loveland, Colorado</span>
      </a>
      <button
        className="nav__hamburger"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span /><span /><span />
      </button>
      <ul className={`nav__links${menuOpen ? ' nav__links--open' : ''}`}>
        {NAV_LINKS.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              aria-current={current === l.href || (l.href !== '/' && current.startsWith(l.href)) ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          </li>
        ))}
        <li className="nav__social-item">
          <SocialLinks className="social--nav" />
        </li>
        <li>
          <a href={SITE.phoneHref} className="nav__phone">{SITE.phoneDisplay}</a>
        </li>
        <li>
          <a href="#contact" className="nav__cta" onClick={() => setMenuOpen(false)}>
            Get a quote
          </a>
        </li>
      </ul>
    </nav>
  );
}

// Phone-width action bar. It appears once the visitor scrolls past the first screen, so the
// two things most people come to do are always one tap away.
export function MobileBar() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const handler = () => setShown(window.scrollY > 480);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return (
    <div className={`mobile-bar${shown ? ' mobile-bar--shown' : ''}`}>
      <a href={SITE.phoneHref} className="mobile-bar__call" tabIndex={shown ? 0 : -1}>Call {SITE.phoneDisplay}</a>
      <a href="#contact" className="mobile-bar__quote" tabIndex={shown ? 0 : -1}>Request a consultation</a>
    </div>
  );
}

// Tabbed compartments. Every panel is in the prerendered HTML, so search engines and AI crawlers
// read all of it; visitors see one panel at a time instead of scrolling past everything.
// A tab can be linked directly: /#residential or /residential/kitchen-remodeling/#faq opens that tab.
export function Tabs({ id, label, tabs, tone = 'light' }) {
  const [active, setActive] = useState(tabs[0].key);
  const listRef = useRef(null);

  useEffect(() => {
    const fromHash = () => {
      const key = window.location.hash.slice(1);
      if (!tabs.some((t) => t.key === key)) return;
      setActive(key);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: 'start' });
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const select = (key) => {
    if (key === active) return;
    setActive(key);
    track('tab_select', { tab_group: id, tab_name: key });
    if (window.history && window.history.replaceState) window.history.replaceState(null, '', `#${key}`);
  };

  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.key === active);
    let next = -1;
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(tabs[next].key);
    const btn = listRef.current && listRef.current.children[next];
    if (btn) btn.focus();
  };

  return (
    <div className={`tabs tabs--${tone}`} id={id}>
      <div className="tabs__list" role="tablist" aria-label={label} ref={listRef} onKeyDown={onKeyDown}>
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`${id}-tab-${t.key}`}
            className="tabs__tab"
            aria-selected={active === t.key}
            aria-controls={`${id}-panel-${t.key}`}
            tabIndex={active === t.key ? 0 : -1}
            onClick={() => select(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`${id}-panel-${t.key}`}
          className="tabs__panel"
          aria-labelledby={`${id}-tab-${t.key}`}
          hidden={active !== t.key}
          data-tabpanel
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}

// Questions collapse to one line each and open on tap. The answers stay in the HTML.
export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details
          className="faq__item"
          key={f.q}
          onToggle={(e) => { if (e.currentTarget.open) track('faq_open', { question: f.q }); }}
        >
          <summary><h3>{f.q}</h3></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Breadcrumbs({ trail }) {
  if (!trail || trail.length < 2) return null;
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((t, i) => (
          <li key={t.path}>
            {i < trail.length - 1 ? <a href={t.path}>{t.name}</a> : <span aria-current="page">{t.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({ eyebrow, title, lede, trail, actions = true }) {
  return (
    <header className="page-hero">
      <div className="container">
        <Breadcrumbs trail={trail} />
        {eyebrow && <p className="page-hero__eyebrow">{eyebrow}</p>}
        <h1 className="page-hero__title">{title}</h1>
        {lede && <p className="page-hero__lede">{lede}</p>}
        {actions && (
          <div className="hero__actions">
            <a href="#contact" className="btn btn--primary">Request a Quote</a>
            <a href={SITE.phoneHref} className="btn btn--ghost">Call {SITE.phoneDisplay}</a>
          </div>
        )}
      </div>
    </header>
  );
}

export function ServiceCards({ services, variant = 'dark', headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <div className={`services__grid${variant === 'light' ? ' services__grid--light' : ''}`}>
      {services.map((s) => (
        <a className="service-card" key={s.path} href={s.path}>
          <span className="service-card__icon"><ServiceIcon slug={s.slug} /></span>
          <H className="service-card__title">{s.short}</H>
          <p className="service-card__desc">{s.card}</p>
          <span className="service-card__more" aria-hidden="true">Learn more</span>
        </a>
      ))}
    </div>
  );
}

export function ProcessSteps({ group }) {
  return (
    <ol className="steps">
      {PROCESS[group].map((step, i) => (
        <li className="steps__item" key={step.title}>
          <span className="steps__num">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3 className="steps__title">{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function SideCta() {
  return (
    <div className="side-card side-card--cta">
      <p className="side-card__label">Talk to a builder</p>
      <a href={SITE.phoneHref} className="side-card__phone">{SITE.phoneDisplay}</a>
      <p className="side-card__text">Call, or send the details and we will get back to you.</p>
      <a href="#contact" className="btn btn--primary btn--full">Request a Quote</a>
    </div>
  );
}

export function SideLinks({ title, links }) {
  return (
    <div className="side-card">
      <p className="side-card__label">{title}</p>
      <ul className="side-card__links">
        {links.map((l) => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>
    </div>
  );
}

export function Contact({
  heading = "Let's talk about your project.",
  body = "Whether you're in early planning or ready to build, we want to hear about it. Reach out and someone from our team will be in touch.",
  projectType = '',
  headingLevel = 2,
}) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', projectType, message: '' });
  const [status, setStatus] = useState('idle');
  const H = `h${headingLevel}`;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (e.target.elements._gotcha.value) return;
    setStatus('sending');
    const body = JSON.stringify({ ...form, page: window.location.pathname });
    const post = (url) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body });
    let saved = false;
    let emailed = false;
    try {
      // Primary: our own endpoint saves the inquiry and emails it.
      const res = await post(SITE.formEndpoint);
      const j = await res.json().catch(() => ({}));
      saved = res.ok && j.ok === true;
      emailed = j.emailed === true;
    } catch {}
    if (!saved || !emailed) {
      // Backup notifier, so an inquiry still reaches the inbox if our email leg is down.
      try {
        const res = await post(SITE.formFallback);
        if (res.ok) saved = true;
      } catch {}
    }
    if (saved) {
      setStatus('sent');
      track('generate_lead', { form_id: 'contact', project_type: form.projectType || 'unspecified' });
    } else {
      setStatus('error');
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact__inner">
          <div className="contact__info">
            <span className="section-label">Contact</span>
            <H className="contact__headline">{heading}</H>
            <p className="contact__body">{body}</p>
            <a href={SITE.phoneHref} className="contact__phone">{SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`} className="contact__email">{SITE.email}</a>
            <p className="contact__location">{SITE.addressDisplay}</p>
            <p className="contact__location">Serving Northern Colorado and the mountain towns</p>
            <a
              href={THUMBTACK.url}
              className="contact__thumbtack"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('thumbtack_click', { link_url: THUMBTACK.url, placement: 'contact' })}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false">
                {SOCIAL_ICONS.thumbtack}
              </svg>
              <span>
                <strong>Prefer Thumbtack?</strong>
                <em>Request a quote from Standard Building Company there</em>
              </span>
            </a>
          </div>
          <div className="contact__form-wrap">
            {status === 'sent' ? (
              <div className="contact__success" role="status">
                <span className="contact__success-icon">✓</span>
                <p>Message received. We'll be in touch shortly.</p>
              </div>
            ) : status === 'error' ? (
              <div className="contact__success" role="alert">
                <span className="contact__success-icon contact__success-icon--error">!</span>
                <p>Something went wrong. Please call us at {SITE.phoneDisplay}.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={handleChange} placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} placeholder="(970) 000-0000" />
                </div>
                </div>
                <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="projectType">Project type</label>
                  <select id="projectType" name="projectType" value={form.projectType} onChange={handleChange}>
                    <option value="">Select one</option>
                    <option value="kitchen-bath">Kitchen or bathroom</option>
                    <option value="basement">Basement finishing</option>
                    <option value="addition">Addition or whole-home remodel</option>
                    <option value="custom-home">Custom home</option>
                    <option value="garage-adu">ADU, garage, or shop</option>
                    <option value="exterior">Decks, roofing, siding, windows, or concrete</option>
                    <option value="design">Architectural design and permitting</option>
                    <option value="other">Something else</option>
                  </select>
                </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="4" required value={form.message} onChange={handleChange} placeholder="Tell us about your project..." />
                </div>
                <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" className="form-honeypot" aria-hidden="true" />
                <button type="submit" className="btn btn--primary btn--full" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// A footer column. On phones the list is collapsed behind its heading; on wider screens it is
// always open. The links are in the HTML either way.
function FooterCol({ title, href, links }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`footer__col${open ? ' footer__col--open' : ''}`}>
      <div className="footer__col-head">
        <a href={href} className="footer__heading">{title}</a>
        <button
          type="button"
          className="footer__toggle"
          aria-expanded={open}
          aria-label={`${open ? 'Hide' : 'Show'} ${title} links`}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" />
        </button>
      </div>
      <ul>
        {links.map((l) => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>
    </div>
  );
}

const FAMILY = [
  { kind: 'Commercial', name: 'Standard Development Company', note: 'Commercial construction and development', url: 'https://standarddevelopmentcompany.com/' },
  { kind: 'Roofing', name: 'Standard Roofing Company', note: 'Roof replacement and specialty roofing', url: 'https://standardroofingcompany.net/' },
  { kind: 'Web and data', name: 'Standard Data Company', note: 'Websites and data tools', url: 'https://standarddatacompany.net/' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cols">
          <div className="footer__brand">
            <div className="footer__logo">
              <Wordmark className="wordmark--footer" />
              <span className="footer__logo-sub">Residential design-build<br />Loveland, Colorado · Est. {SITE.founded}</span>
            </div>
            <p className="footer__address">{SITE.name}<br />{SITE.addressDisplay}</p>
            <a href={SITE.phoneHref} className="footer__phone">{SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`} className="footer__email">{SITE.email}</a>
            <SocialLinks className="social--footer" />
          </div>
          <FooterCol
            title="Services"
            href={GROUPS.residential.path}
            links={SERVICES.residential.map((s) => ({ href: s.path, label: s.short }))}
          />
          <FooterCol
            title="Company"
            href="/about/"
            links={[
              { href: '/design-build/', label: 'Design-Build' },
              { href: '/process/', label: 'Our Process' },
              { href: '/about/', label: 'About' },
              { href: '/pricing/', label: 'Pricing' },
              { href: '/insights/', label: 'Insights' },
              { href: '/faq/', label: 'FAQ' },
              { href: '/contact/', label: 'Contact' },
              { href: '/privacy/', label: 'Privacy' },
            ]}
          />
          <FooterCol
            title="Northern Colorado"
            href="/service-areas/"
            links={AREA_REGIONS[0].areas.map((a) => ({ href: a.path, label: `${a.name}, CO` }))}
          />
          <FooterCol
            title="Mountain Towns"
            href="/service-areas/"
            links={AREA_REGIONS[1].areas.map((a) => ({ href: a.path, label: `${a.name}, CO` }))}
          />
        </div>
        <div className="family">
          <p className="family__lead">
            <strong>Full service, residential to commercial.</strong> Homes are designed and built by us, Standard Building Company. Commercial projects are developed and built by <a href="https://standarddevelopmentcompany.com/" rel="noopener">Standard Development Company</a>. And the roof on top of it all comes from <a href="https://standardroofingcompany.net/" rel="noopener">Standard Roofing Company</a>. And the websites and data tools behind it all are built by <a href="https://standarddatacompany.net/" rel="noopener">Standard Data Company</a>.
          </p>
          <ul className="family__list">
            <li className="family__card family__card--here">
              <span className="family__kind">Homes</span>
              <span className="family__name">Standard Building Company</span>
              <span className="family__note">You are here</span>
            </li>
            {FAMILY.map((f) => (
              <li key={f.url}>
                <a className="family__card" href={f.url} rel="noopener" onClick={() => track('sister_click', { link_url: f.url })}>
                  <span className="family__kind">{f.kind}</span>
                  <span className="family__name">{f.name}</span>
                  <span className="family__note">{f.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} Standard Building Company. All rights reserved.</p>
      </div>
    </footer>
  );
}
