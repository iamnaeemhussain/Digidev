import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronDown, ChevronRight,
  CircleHelp, CodeXml, Facebook, Globe2, Instagram, Linkedin, Mail, Menu, MessageCircle,
  MousePointer2, Play, Plus, Search, Send, ShieldCheck, Smartphone, Sparkles, Star,
  TrendingUp, X, Zap,
} from 'lucide-react';
import {
  benefits, contactEmail, contactEndpoint, faqs, navigation, plans, process,
  projects, serviceOptions, services, socialLinks, testimonials, whatsappUrl,
} from './data.js';
import { validateContact } from './validation.js';

function Logo({ footer = false }) {
  return (
    <a className={`logo${footer ? ' logo--footer' : ''}`} href="#home" aria-label="DigiDex home">
      <svg className="logo-mark" width="35" height="35" viewBox="0 0 35 35" fill="none" aria-hidden="true">
        <path d="M3 5h13.5C26 5 32 10.2 32 17.5S26 30 16.5 30H3V5Z" stroke="currentColor" strokeWidth="3.3" strokeLinejoin="round" />
        <path d="M11 12.3h5.1c4.9 0 7.6 1.9 7.6 5.2s-2.7 5.2-7.6 5.2H11v-10.4Z" fill="currentColor" />
        <path d="M1 17.5h13" stroke="#08121e" strokeWidth="4" />
        <path d="M1 17.5h12" stroke="currentColor" strokeWidth="2.4" />
      </svg>
      <span>Digi<span className="logo-dex">Dex</span><span className="logo-dot">.</span></span>
    </a>
  );
}

function Button({ children, href, secondary = false, className = '', ...props }) {
  const classes = `button ${secondary ? 'button--secondary' : 'button--primary'} ${className}`.trim();
  return href ? <a className={classes} href={href} {...props}>{children}</a> : <button className={classes} {...props}>{children}</button>;
}

function SectionIntro({ eyebrow, title, accent, description, centered = false, children }) {
  return (
    <div className={`section-intro${centered ? ' section-intro--center' : ''}`}>
      <div>
        <p className="eyebrow"><span />{eyebrow}</p>
        <h2>{title}{accent && <><br /><span>{accent}</span></>}</h2>
      </div>
      {(description || children) && <div className="section-intro__side">{description && <p>{description}</p>}{children}</div>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const menuButton = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      });
    }, { rootMargin: '-20% 0px -65% 0px' });
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function onKey(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />
        <nav id="primary-navigation" className={`navigation${menuOpen ? ' navigation--open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href} className={active === item.href ? 'is-active' : ''} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          <a className="navigation__mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s Talk <ArrowUpRight size={17} /></a>
        </nav>
        <Button href="#contact" className="header__cta">Let’s Talk <ArrowUpRight size={18} strokeWidth={2.3} /></Button>
        <button ref={menuButton} type="button" className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

function Dashboard() {
  return (
    <div className="hero-visual" role="img" aria-label="Illustrative website growth dashboard">
      <div className="visual-grid" aria-hidden="true" />
      <div className="visual-orbit visual-orbit--outer" aria-hidden="true" />
      <div className="visual-orbit visual-orbit--inner" aria-hidden="true" />
      <div className="visual-star visual-star--one" aria-hidden="true">✳</div>
      <div className="visual-star visual-star--two" aria-hidden="true">+</div>
      <div className="visual-star visual-star--three" aria-hidden="true">+</div>
      <div className="visual-dot visual-dot--one" aria-hidden="true" />
      <div className="visual-dot visual-dot--two" aria-hidden="true" />
      <img className="hero-sculpture" src="/images/hero-orbit.png" alt="" fetchPriority="high" width="1024" height="1024" />
      <div className="dashboard">
        <div className="dashboard__top"><div className="window-dots"><i /><i /><i /></div><div className="dashboard__url"><ShieldCheck size={10} /> digidex.studio</div><span className="dashboard__more">•••</span></div>
        <div className="dashboard__body">
          <div className="dashboard__nav"><span><i />digi<span>dex.</span></span><span>Overview <ChevronDown size={9} /></span><span className="dashboard__avatar">D</span></div>
          <div className="dashboard__heading"><div><span>YOUR BUSINESS, IN MOTION.</span><h3>Let’s grow<span>.</span></h3></div><span className="dashboard__live"><i /> Live overview</span></div>
          <div className="dashboard__stats"><div><span>Visitors</span><strong>12,840<small>↗ 24.8%</small></strong></div><div><span>Conversions</span><strong>1,284<small>↗ 18.6%</small></strong></div><div><span>Growth</span><strong>32.6%<small>↗ 8.2%</small></strong></div></div>
          <div className="dashboard__chart"><div><span>Growth overview</span><span>Last 6 months <ChevronDown size={9} /></span></div><svg viewBox="0 0 360 100" fill="none" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#38e2c3" stopOpacity=".25" /><stop offset="1" stopColor="#38e2c3" stopOpacity="0" /></linearGradient></defs><path d="M0 20H360M0 50H360M0 80H360" stroke="#233344" strokeDasharray="3 4" /><path d="M0 83C18 83 24 70 43 72S71 88 93 66S125 64 142 54S173 68 191 45S220 51 240 33S270 48 290 28S320 33 340 13S352 11 360 7V100H0Z" fill="url(#chartFill)"/><path d="M0 83C18 83 24 70 43 72S71 88 93 66S125 64 142 54S173 68 191 45S220 51 240 33S270 48 290 28S320 33 340 13S352 11 360 7" stroke="#43ebcb" strokeWidth="2.5" strokeLinecap="round"/><circle cx="340" cy="13" r="4" fill="#43ebcb" stroke="#102330" strokeWidth="2" /></svg><div className="dashboard__months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div></div>
        </div>
      </div>
      <div className="floating-card floating-card--performance"><span className="floating-card__icon"><Zap size={20} strokeWidth={2.2} /></span><div><strong>Built to perform<span>.</span></strong><span>Fast. By default.</span></div><span className="floating-card__status"><i /></span></div>
      <div className="floating-card floating-card--growth"><div className="floating-card__top"><span><TrendingUp size={18} /></span><span>GROWTH, BY DESIGN.</span></div><strong>More than<br />just a website<span>.</span></strong><div className="floating-card__bottom"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
      <div className="visual-caption"><span /> <span>GOOD THINGS GROW TOGETHER.</span> <span /></div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge"><span><i /></span> YOUR BUSINESS. BUILT BETTER. <ChevronRight size={13} /></div>
          <h1 id="hero-title">Websites That<br /><span>Grow Your</span><br />Business<span className="hero__period">.</span></h1>
          <p className="hero__description">DigiDex builds fast, modern, conversion-focused websites — designed to turn visitors into customers.</p>
          <div className="hero__actions"><Button href="#contact">Get a Free Quote <ArrowUpRight size={21} strokeWidth={2.3} /></Button><Button href="#work" secondary><Play size={16} strokeWidth={2} /> See Our Work</Button></div>
          <div className="hero__trust"><div className="hero__trust-icon"><Check size={15} strokeWidth={2.6} /></div><span>No fluff. No pressure. <strong>Just better websites.</strong></span></div>
        </div>
        <Dashboard />
      </div>
      <div className="container hero__bottom"><div><span className="hero__bottom-line" /> <span>SMALL DETAILS. <strong>BIG DIFFERENCE.</strong></span></div><div className="hero__features"><span><Zap size={17} /> Fast by default</span><span><Smartphone size={17} /> Mobile-first</span><span><Search size={17} /> SEO-ready</span><span><MousePointer2 size={17} /> Built to convert</span></div><a href="#why-digidex" className="hero__scroll" aria-label="Scroll to why DigiDex"><ArrowDown size={19} /></a></div>
    </section>
  );
}

function Why() {
  return (
    <section id="why-digidex" className="section why" aria-labelledby="why-heading">
      <span id="why-digidev" aria-hidden="true" />
      <div className="container">
        <div id="why-heading"><SectionIntro eyebrow="01 / WHY CHOOSE DIGIDEX" title="Not just a website." accent="A better way to grow." description="We don’t just build websites — we build growth engines. Good design, smart development, and a little extra care to help your business move forward." /></div>
        <div className="benefits-grid">{benefits.map(({ icon: Icon, title, description }, index) => <article className="benefit-card reveal" key={title}><div className="card-top"><span className="icon-box"><Icon size={23} strokeWidth={1.8} /></span><span className="card-number">0{index + 1}</span></div><h3>{title}</h3><p>{description}</p></article>)}</div>
        <div className="why__note"><Sparkles size={17} /><span>Good people. Good work. <strong>Good things grow together.</strong></span></div>
      </div>
    </section>
  );
}

function Services({ onSelect }) {
  return (
    <section id="services" className="section services" aria-labelledby="services-heading">
      <div className="container">
        <div id="services-heading"><SectionIntro eyebrow="02 / WHAT WE DO" title="Good ideas deserve" accent="better websites." description="From your very first website to your next big step, we make the digital side of your business feel a little easier." /></div>
        <div className="services-grid">{services.map(({ icon: Icon, title, description, tag }, index) => <article className="service-card reveal" key={title}><div className="service-card__top"><span className="icon-box"><Icon size={25} strokeWidth={1.8} /></span><a href="#contact" aria-label={`Ask about ${title}`} onClick={() => onSelect(['Business website', 'Landing page', 'Website redesign', 'SEO & performance', 'SEO & performance', 'Maintenance & support'][index])}><ArrowUpRight size={23} strokeWidth={1.7} /></a></div><p className="service-card__tag">{tag}</p><h3>{title}</h3><p>{description}</p></article>)}</div>
        <div className="services__footer"><span>Not sure where to start? <strong>That’s what we’re here for.</strong></span><a href="#contact" className="text-link">Let’s figure it out together <ArrowRight size={18} /></a></div>
      </div>
    </section>
  );
}

function ProjectPreview({ project }) {
  if (project.theme === 'luma') return <div className="project-preview project-preview--luma" role="img" aria-label="Luma Wellness concept website preview featuring a calm, sunlit studio interior"><div className="mock-browser"><div className="mock-browser__bar"><i /><i /><i /><span>luma.studio</span></div><div className="luma-nav"><strong>luma<span>.</span></strong><span>Our space &nbsp;&nbsp; The experience &nbsp;&nbsp; <b>Let’s begin ↗</b></span></div><div className="luma-content"><div><span>ROOM TO BREATHE.</span><strong>Come back<br />to <em>yourself.</em></strong><p>Feel better. Live lighter. Find a little more you.</p><b>Find your balance <ArrowUpRight size={9} /></b></div><img src="/images/luma-interior.jpg" alt="" loading="lazy" width="640" height="360" /></div><div className="luma-footer"><span>GOOD THINGS TAKE A LITTLE SPACE.</span><span>01 / A LITTLE MORE YOU.</span></div></div><div className="project-preview__label"><span /> A LITTLE CALM GOES A LONG WAY.</div></div>;
  if (project.theme === 'orbit') return <div className="project-preview project-preview--orbit" role="img" aria-label="Orbit Analytics concept website preview featuring a purple orbital growth graphic"><div className="mock-browser"><div className="mock-browser__bar"><i /><i /><i /><span>orbit.app</span></div><div className="orbit-nav"><strong><span>◉</span> orbit<span>.</span></strong><span>Features &nbsp;&nbsp; Why Orbit &nbsp;&nbsp; <b>Get started ↗</b></span></div><div className="orbit-content"><div><span><i /> BETTER DATA. BETTER DECISIONS.</span><strong>Make sense<br />of <em>what’s next.</em></strong><p>All your numbers. One clearer picture.</p><b>Get started for free <ArrowUpRight size={9} /></b></div><div className="orbit-graphic"><div className="orbit-graphic__ring orbit-graphic__ring--one" /><div className="orbit-graphic__ring orbit-graphic__ring--two" /><div className="orbit-graphic__ring orbit-graphic__ring--three" /><div className="orbit-graphic__center"><TrendingUp size={29} strokeWidth={1.6} /></div><span className="orbit-graphic__bubble"><i /> +32.6%</span></div></div><div className="orbit-footer"><span>BUILT FOR THE WAY YOU GROW.</span><span>01 / A CLEARER PICTURE.</span></div></div><div className="project-preview__label"><span /> GOOD DATA. GREAT DECISIONS.</div></div>;
  return <div className="project-preview project-preview--forma" role="img" aria-label="Forma Studio concept website preview featuring modern concrete architecture"><div className="mock-browser"><div className="mock-browser__bar"><i /><i /><i /><span>forma.studio</span></div><div className="forma-nav"><strong>forma<span>.</span></strong><span>Studio &nbsp;&nbsp; Projects &nbsp;&nbsp; <b>Say hello ↗</b></span></div><div className="forma-content"><img src="/images/forma-architecture.jpg" alt="" loading="lazy" width="640" height="360" /><div><span>SPACE TO THINK DIFFERENTLY.</span><strong>Built to<br /><em>feel different.</em></strong><b>Explore our work <ArrowUpRight size={9} /></b></div></div><div className="forma-footer"><span>THOUGHTFUL BY DESIGN.</span><span>01 / MADE TO MATTER.</span></div></div><div className="project-preview__label"><span /> GOOD DESIGN HAS GOOD BONES.</div></div>;
}

function Portfolio() {
  const [filter, setFilter] = useState('All work');
  const filters = ['All work', 'Business websites', 'Landing pages', 'Redesigns'];
  const shown = filter === 'All work' ? projects : projects.filter((project) => project.category === filter);
  return (
    <section id="work" className="section portfolio" aria-labelledby="work-heading">
      <div className="container">
        <div id="work-heading"><SectionIntro eyebrow="03 / A LITTLE INSPIRATION" title="Good work." accent="Real possibilities." description="A few ideas of what we could build together. These concept projects show what’s possible, not past client results." /></div>
        <div className="portfolio__filters" role="group" aria-label="Filter projects">{filters.map((item) => <button type="button" key={item} className={filter === item ? 'is-active' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="portfolio-grid" aria-live="polite">{shown.map((project) => <article className="project-card reveal" key={project.id}><ProjectPreview project={project} /><div className="project-card__content"><div><span>{project.tag}</span><h3>{project.name}</h3></div><a href="#contact" aria-label={`Talk about a project like ${project.name}`}><ArrowUpRight size={23} strokeWidth={1.8} /></a></div><p>{project.result}</p><div className="project-card__footer"><span>{project.type}</span><span>Concept project</span></div></article>)}</div>
        <div className="portfolio__footer"><span>Good things start with a conversation<span>.</span></span><a href="#contact" className="text-link">Let’s make something great <ArrowRight size={18} /></a></div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="section process" aria-labelledby="process-heading">
      <div className="container"><div id="process-heading"><SectionIntro eyebrow="04 / HOW WE GET THERE" title="Good things grow" accent="one step at a time." description="No guesswork. No disappearing acts. Just a clear, collaborative process from the first hello to what comes next." /></div><div className="process-grid">{process.map(({ icon: Icon, name, description }, index) => <article className="process-step reveal" key={name}><div className="process-step__line"><span className="process-step__number">0{index + 1}</span><span className="process-step__connector" />{index < process.length - 1 && <ChevronRight size={18} />}</div><div className="process-step__icon"><Icon size={24} strokeWidth={1.8} /></div><h3>{name}<span>.</span></h3><p>{description}</p></article>)}</div></div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-heading">
      <div className="container"><div id="testimonials-heading"><SectionIntro eyebrow="05 / KIND WORDS GO A LONG WAY" title="Good work feels" accent="even better together." description="A little preview of the kind of experience we aim to create. Sample testimonials are shown below." /></div><div className="testimonials-grid">{testimonials.map((item) => <article className="testimonial-card reveal" key={item.name}><div className="testimonial-card__top"><div role="img" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star size={17} key={index} fill="currentColor" strokeWidth={0} />)}</div><span>“</span></div><blockquote>“{item.quote}”</blockquote><div className="testimonial-card__person"><span className={`avatar avatar--${item.color}`}>{item.initials}</span><div><strong>{item.name}</strong><span>{item.role}</span></div><span className="testimonial-card__sample">SAMPLE</span></div></article>)}</div></div>
    </section>
  );
}

function Pricing({ onSelect }) {
  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-heading">
      <div className="container"><div id="pricing-heading"><SectionIntro eyebrow="06 / GOOD WORK. FAIR PRICING." title="Big on value." accent="Built around you." description="No confusing packages or surprise extras. Just honest options that fit where you are and where you want to go." /></div><div className="pricing-grid">{plans.map((plan) => <article className={`pricing-card reveal${plan.featured ? ' pricing-card--featured' : ''}`} key={plan.name}>{plan.featured && <div className="pricing-card__popular"><Sparkles size={14} /> THE GROWTH FAVORITE</div>}<div className="pricing-card__heading"><span className="pricing-card__icon">{plan.name === 'Starter' ? <Zap size={23} strokeWidth={1.8} /> : plan.name === 'Growth' ? <TrendingUp size={23} strokeWidth={1.8} /> : <Sparkles size={23} strokeWidth={1.8} />}</span><h3>{plan.name}<span>.</span></h3><p>{plan.description}</p></div><div className="pricing-card__price"><strong>Contact for quote</strong><span>Let’s find the right fit for you.</span></div><ul>{plan.features.map((feature) => <li key={feature}><Check size={17} strokeWidth={2.3} />{feature}</li>)}</ul><Button href="#contact" secondary={!plan.featured} onClick={() => onSelect(`${plan.name} package`)}>Let’s talk {plan.name.toLowerCase()} <ArrowUpRight size={19} strokeWidth={2.1} /></Button></article>)}</div><div className="pricing__note"><ShieldCheck size={18} /><span>No pressure, no obligation. <strong>Just an honest conversation.</strong></span></div></div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-heading"><div className="container faq__inner"><div className="faq__intro"><div id="faq-heading"><SectionIntro eyebrow="07 / A LITTLE MORE CLARITY" title="Good questions." accent="Straight answers." description="Wondering about something? Here are a few things people often ask before we get started." /></div><a href="#contact" className="text-link">Still curious? Let’s talk <ArrowRight size={18} /></a></div><div className="faq__list">{faqs.map((item, index) => <article className={`faq-item${open === index ? ' faq-item--open' : ''}`} key={item.question}><h3><button type="button" aria-expanded={open === index} aria-controls={`faq-panel-${index}`} id={`faq-question-${index}`} onClick={() => setOpen(open === index ? null : index)}><span><span className="faq-item__number">0{index + 1}.</span>{item.question}</span><Plus size={21} strokeWidth={1.8} /></button></h3><div className="faq-item__panel" id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-question-${index}`} hidden={open !== index}><p>{item.answer}</p></div></article>)}</div></div></section>
  );
}

function SocialLinks({ footer = false }) {
  const icons = { linkedin: Linkedin, instagram: Instagram, facebook: Facebook };
  return <div className={`social-links${footer ? ' social-links--footer' : ''}`}>{socialLinks.map(({ name, href, icon }) => { const Icon = icons[icon]; return <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name}><Icon size={18} strokeWidth={1.8} /></a>; })}</div>;
}

const emptyForm = { name: '', email: '', business: '', service: '', message: '', website: '' };

function Contact({ selectedService, clearSelection }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const formRef = useRef(null);

  useEffect(() => {
    if (selectedService) {
      setValues((current) => ({ ...current, service: selectedService }));
      setErrors((current) => ({ ...current, service: undefined }));
      clearSelection();
    }
  }, [selectedService, clearSelection]);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function submit(event) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const field = Object.keys(nextErrors)[0];
      formRef.current?.elements.namedItem(field)?.focus();
      return;
    }
    setStatus('sending');
    setSubmitError('');
    try {
      const response = await fetch(contactEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error(result.message || 'We couldn’t send your message. Please try again or email us directly.');
      setSubmittedName(values.name.trim().split(/\s+/)[0]);
      setStatus('success');
      setValues(emptyForm);
    } catch (error) {
      setStatus('error');
      setSubmitError(error.message || 'We couldn’t send your message. Please try again or email us directly.');
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-heading"><div className="container contact__inner"><div className="contact__copy"><p className="eyebrow"><span />08 / LET’S MAKE GOOD THINGS HAPPEN.</p><h2 id="contact-heading">Let’s build<br />something that<br /><span>grows your<br />business<span className="contact__period">.</span></span></h2><p>Big idea? Small question? Just figuring things out? We’d love to hear what you have in mind.</p><div className="contact__details"><a href={`mailto:${contactEmail}`}><span><Mail size={20} strokeWidth={1.8} /></span><div><small>GOOD THINGS START WITH HELLO.</small><strong>{contactEmail}</strong></div><ArrowUpRight size={20} /></a><a className="whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer"><span><MessageCircle size={20} strokeWidth={1.8} /></span><div><small>MORE OF A CHAT PERSON?</small><strong>Say hello on WhatsApp</strong></div><ArrowUpRight size={20} /></a></div><div className="contact__social"><span>LET’S STAY IN THE LOOP.</span><SocialLinks /></div></div><div className="contact-form-card"><div className="contact-form-card__heading"><div><span>YOUR NEXT CHAPTER STARTS HERE.</span><h3>Tell us a little about it<span>.</span></h3></div><span className="contact-form-card__icon"><Send size={24} strokeWidth={1.7} /></span></div>{status === 'success' ? <div className="form-success" role="status"><span><CheckCircle2 size={40} strokeWidth={1.7} /></span><h4>Good things are on the way, {submittedName}!</h4><p>Your message has been received. Thanks for telling us about your project. We’re looking forward to learning more.</p><Button type="button" onClick={() => setStatus('idle')}>Send another message <ArrowRight size={19} /></Button></div> : <form ref={formRef} onSubmit={submit} noValidate><div className="form-row"><div className="form-field"><label htmlFor="name">Name <span>*</span></label><input id="name" name="name" value={values.name} onChange={update} placeholder="Your name" autoComplete="name" maxLength="100" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <span className="field-error" id="name-error">{errors.name}</span>}</div><div className="form-field"><label htmlFor="email">Email <span>*</span></label><input id="email" name="email" type="email" value={values.email} onChange={update} placeholder="you@business.com" autoComplete="email" maxLength="254" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <span className="field-error" id="email-error">{errors.email}</span>}</div></div><div className="form-row"><div className="form-field"><label htmlFor="business">Business name <small>(optional)</small></label><input id="business" name="business" value={values.business} onChange={update} placeholder="Your business name" autoComplete="organization" maxLength="150" aria-invalid={Boolean(errors.business)} aria-describedby={errors.business ? 'business-error' : undefined} />{errors.business && <span className="field-error" id="business-error">{errors.business}</span>}</div><div className="form-field"><label htmlFor="service">What do you need? <span>*</span></label><div className="select-wrap"><select id="service" name="service" value={values.service} onChange={update} required aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? 'service-error' : undefined}><option value="" disabled>Select a service</option>{serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select><ChevronDown size={18} /></div>{errors.service && <span className="field-error" id="service-error">{errors.service}</span>}</div></div><div className="form-field"><label htmlFor="message">Message <span>*</span></label><textarea id="message" name="message" value={values.message} onChange={update} placeholder="Tell us what you’re thinking about…" rows="4" maxLength="3000" required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />{errors.message && <span className="field-error" id="message-error">{errors.message}</span>}</div><div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" value={values.website} onChange={update} tabIndex="-1" autoComplete="off" /></div>{submitError && <p className="form-error" role="alert">{submitError} <a href={`mailto:${contactEmail}`}>Email us instead.</a></p>}<Button type="submit" className="form-submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending your message…' : 'Let’s get growing'}{status === 'sending' ? <span className="loading-spinner" /> : <ArrowUpRight size={21} strokeWidth={2.2} />}</Button><p className="form-note"><ShieldCheck size={15} /> No spam. No pressure. Just good conversations.</p></form>}</div></div></section>
  );
}

function Footer() {
  return <footer className="footer"><div className="container"><div className="footer__main"><div className="footer__brand"><Logo footer /><p>Developed to grow<span>.</span></p><span>Good websites. Good people. Good things ahead.</span></div><div className="footer__links"><div><h3>THE GOOD STUFF.</h3><a href="#why-digidex">Why DigiDex</a><a href="#services">Services</a><a href="#work">Our Work</a></div><div><h3>LET’S GET TO IT.</h3><a href="#pricing">Pricing</a><a href="#faq">FAQ</a><a href="#contact">Get in touch</a></div></div><div className="footer__social"><h3>GOOD TO CONNECT.</h3><SocialLinks footer /><a href={`mailto:${contactEmail}`}>{contactEmail} <ArrowUpRight size={15} /></a></div></div><div className="footer__bottom"><span>© {new Date().getFullYear()} DigiDex. All rights reserved.</span><span>Made with care<span className="footer__heart">♥</span>and a little ambition.</span><a href="#home">Back to top <ArrowUpRight size={15} /></a></div></div></footer>;
}

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const clearSelection = React.useCallback(() => setSelectedService(''), []);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible')); return undefined; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
    const observeReveals = () => document.querySelectorAll('.reveal:not(.is-visible)').forEach((element) => observer.observe(element));
    observeReveals();
    const mutations = new MutationObserver(observeReveals);
    mutations.observe(document.getElementById('main-content'), { childList: true, subtree: true });
    return () => { observer.disconnect(); mutations.disconnect(); };
  }, []);
  return <><a href="#main-content" className="skip-link">Skip to content</a><Header /><main id="main-content"><Hero /><Why /><Services onSelect={setSelectedService} /><Portfolio /><Process /><Testimonials /><Pricing onSelect={setSelectedService} /><FAQ /><Contact selectedService={selectedService} clearSelection={clearSelection} /></main><Footer /></>;
}
