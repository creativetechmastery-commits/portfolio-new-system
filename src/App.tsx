/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {ArrowRight, Phone, Send, X} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {FormEvent, useEffect, useState} from 'react';
import {ScrollVideoBackground} from './components/ScrollVideoBackground';

interface ServiceItem {
  number: string;
  title: string;
}

interface DetailedServiceItem {
  number: string;
  title: string;
  description: string;
}

interface ProjectItem {
  id: string;
  title: string;
  client: string;
  discipline: string;
  year: string;
  summary: string;
  image: string;
  alt: string;
}

const HERO_SERVICES: ServiceItem[] = [
  {number: '01', title: 'Brand Strategy'},
  {number: '02', title: 'Brand Identity Design'},
  {number: '03', title: 'Packaging Design'},
  {number: '04', title: 'Creative Direction'},
];

const DETAILED_SERVICES: DetailedServiceItem[] = [
  {
    number: '01',
    title: 'SOCIAL MEDIA MARKETING',
    description:
      'Campaigns and content systems that grow real audiences across channels.',
  },
  {
    number: '02',
    title: 'LOGO DESIGN',
    description: 'Distinctive marks built for recognition and longevity',
  },
  {
    number: '03',
    title: 'VIDEO EDITING',
    description: 'Story-driven edits with motion, rhythm, and impact',
  },
  {
    number: '04',
    title: 'BRANDING',
    description:
      'Identity systems — color, type, voice, and visual language',
  },
  {
    number: '05',
    title: 'WEBSITE DESIGN',
    description: 'Premium, conversion-focused websites and landing pages',
  },
];

const PROJECTS: ProjectItem[] = [
  {
    id: 'supa-outerwear',
    title: 'Monolith Outerwear Capsule',
    client: 'Supa Blox',
    discipline: 'Creative Direction · Lookbook',
    year: '2026',
    summary:
      'Minimalist studio campaign and digital flagship direction highlighting technical outerwear silhouettes in stark monochrome lighting.',
    image: '/src/assets/images/showcase_puffer_jacket_1795700927153.jpg',
    alt: 'Black puffer jacket hanging on a brushed steel garment rail against a light studio backdrop',
  },
  {
    id: 'hype-acoustic',
    title: 'Studio Acoustic Identity',
    client: 'Hype Blox',
    discipline: 'Brand Identity · Campaign',
    year: '2026',
    summary:
      'Editorial portrait series and digital launch system for precision wireless studio headphones built around tactile industrial restraint.',
    image: '/src/assets/images/showcase_headphones_portrait_1795700926781.jpg',
    alt: 'Black-and-white editorial profile portrait of a model wearing silver studio headphones',
  },
  {
    id: 'frame-botanical',
    title: 'Volcanic Mineral Formulation',
    client: 'Frame Blox',
    discipline: 'Packaging Design · Strategy',
    year: '2026',
    summary:
      'Architectural apothecary vessel and tactile packaging system crafted for a clinical botanical skincare line.',
    image: '/src/assets/images/showcase_skincare_bottle_1795700927778.jpg',
    alt: 'Minimalist dark glass pump skincare bottle balanced on two textured dark stones',
  },
];

function BrandMark({name}: {name: 'supa' | 'hype' | 'frame' | 'ultra'}) {
  switch (name) {
    case 'supa':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'hype':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M6 5h12l-5 7 5 7H6l5-7-5-7Z" />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.2" />
          <path d="M12 3a9 9 0 0 0 0 18V3Z" fill="currentColor" />
        </svg>
      );
    case 'ultra':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-5 shrink-0" fill="none" aria-hidden="true">
          <circle cx="9" cy="12" r="5.5" fill="currentColor" />
          <circle cx="15" cy="12" r="5.5" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
  }
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M21 5 2.5 12.2c-.8.3-.8 1.4.1 1.7l4.7 1.5 1.8 5.4c.2.7 1.1.9 1.6.4l2.7-2.6 4.8 3.5c.7.5 1.7.1 1.9-.7L22 6.2c.2-.9-.5-1.5-1-1.2Z" />
    </svg>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [inlineSubmitted, setInlineSubmitted] = useState(false);
  const [inlineMessage, setInlineMessage] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openContact = (topic = '') => {
    setContactSubject(topic);
    setModalSubmitted(false);
    setContactOpen(true);
  };

  const handleModalSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setModalSubmitted(true);
  };

  const handleInlineSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInlineSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: prefersReducedMotion ? 'auto' : 'smooth'});
    }
  };

  const jumpToInlineContact = (topic = '') => {
    if (topic) {
      setInlineMessage(`Interested in ${topic}`);
      setInlineSubmitted(false);
    }
    scrollToSection('contact');
    window.setTimeout(() => {
      document.getElementById('inline-contact-name')?.focus();
    }, 450);
  };

  const revealTransition = {
    duration: prefersReducedMotion ? 0 : 0.65,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  return (
    <div className="relative min-h-screen w-full text-white">
      <ScrollVideoBackground />

      <div className="relative z-10">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-black/25 border-b border-white/10">
          <div className="mx-auto max-w-[1280px] px-6 md:px-12 h-16 md:h-[74px] flex items-center justify-between gap-8">
            <div aria-hidden="true" />

            <div className="flex items-center gap-6 md:gap-10">
              <nav className="hidden sm:flex items-center gap-7 text-sm font-medium text-white/80">
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('home');
                  }}
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Home
                </a>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('about');
                  }}
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  About
                </a>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('projects');
                  }}
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Projects
                </a>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('services');
                  }}
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  Services
                </a>
              </nav>

              <button
                type="button"
                onClick={() => openContact()}
                className="inline-flex items-center gap-3 rounded-full bg-white text-zinc-950 pl-4 pr-1.5 py-1.5 text-xs md:text-sm font-semibold hover:bg-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]"
              >
                <span>Get in touch</span>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#FF5A1F] text-white">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section
          id="home"
          className="mx-auto max-w-[1280px] px-6 md:px-12 min-h-[calc(100dvh-74px)] flex flex-col justify-between pt-14 md:pt-20 pb-10 md:pb-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end my-auto py-8">
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={revealTransition}
              className="lg:col-span-7"
            >
              <p className="text-base md:text-xl font-medium text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                Hey, I&apos;m a
              </p>
              <h1 className="mt-2 text-[clamp(2.85rem,6.5vw,5.25rem)] font-bold tracking-tight leading-[0.98] text-white text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]">
                yishak
                <br />
                Digital marketing
              </h1>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{...revealTransition, delay: prefersReducedMotion ? 0 : 0.1}}
              className="lg:col-span-5 lg:pb-3 lg:pl-8"
            >
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white leading-snug max-w-xs drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                Great design should feel invisible.
              </h2>
              <p className="mt-2.5 text-sm text-white/75 leading-relaxed max-w-xs drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                From concept to execution, every detail works effortlessly.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{...revealTransition, delay: prefersReducedMotion ? 0 : 0.18}}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/15"
          >
            {HERO_SERVICES.map((service) => (
              <button
                key={service.number}
                type="button"
                onClick={() => openContact(service.title)}
                className="group text-left py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F]"
              >
                <span className="block text-xs font-semibold tabular-nums text-[#FF5A1F]">
                  {service.number}
                </span>
                <span className="mt-1.5 block text-sm md:text-base font-medium text-white/90 group-hover:text-white transition-colors">
                  {service.title}
                </span>
              </button>
            ))}
          </motion.div>
        </section>

        {/* Trusted Brands Band */}
        <section
          aria-label="Trusted brands"
          className="w-full border-y border-white/10 bg-black/35 backdrop-blur-[3px]"
        >
          <div className="mx-auto max-w-[1280px] px-6 md:px-12 py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-xs md:text-sm font-medium text-white/65 max-w-[190px] leading-snug shrink-0">
              Trusted by Brands I&apos;ve Helped Shape
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-12 items-center flex-1 md:justify-items-end">
              <div className="flex items-center gap-2.5 text-white/90 font-semibold text-sm md:text-base tracking-tight whitespace-nowrap">
                <BrandMark name="supa" />
                <span>Supa Blox</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/90 font-semibold text-sm md:text-base tracking-tight whitespace-nowrap">
                <BrandMark name="hype" />
                <span>Hype Blox</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/90 font-semibold text-sm md:text-base tracking-tight whitespace-nowrap">
                <BrandMark name="frame" />
                <span>Frame Blox</span>
              </div>
              <div className="flex items-center gap-2.5 text-white/80 font-semibold text-sm md:text-base tracking-tight whitespace-nowrap">
                <BrandMark name="ultra" />
                <span>Ultra Blox</span>
              </div>
            </div>
          </div>
        </section>

        {/* Behind the Designs & Selected Work */}
        <section
          id="about"
          className="mx-auto max-w-[1280px] px-6 md:px-12 pt-24 md:pt-32 pb-20 md:pb-28"
        >
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={revealTransition}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#FF5A1F] drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]">
                Behind the Designs
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl md:text-[2.75rem] font-semibold tracking-tight leading-[1.1] text-white max-w-md text-balance drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
                Shaping Experiences That Make Life Simpler
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pt-4">
              <p className="text-lg md:text-xl font-medium leading-relaxed text-white/95 max-w-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                I&apos;m a product designer focused on building clean, intuitive interfaces that
                solve real-world problems.
              </p>

              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-white/70 max-w-[220px] leading-snug">
                  Let&apos;s Build Something Meaningful Together
                </p>

                <button
                  type="button"
                  onClick={() => openContact()}
                  className="inline-flex items-center gap-3 rounded-full bg-[#FF5A1F] hover:bg-[#ff6c36] text-white pl-5 pr-2 py-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Get in touch</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-[#FF5A1F]">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* 3-Column Visual Showcase Cards */}
          <div
            id="projects"
            className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7"
          >
            {PROJECTS.map((project, index) => (
              <motion.button
                key={project.id}
                type="button"
                initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.2}}
                transition={{
                  ...revealTransition,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                }}
                onClick={() => setSelectedProject(project)}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/15 bg-zinc-900/70 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F]"
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({...prev, [project.id]: true}))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center p-6 bg-zinc-900 text-center">
                    <span className="text-xs text-white/60">{project.client}</span>
                    <span className="mt-2 text-base font-medium text-white">{project.title}</span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                  <p className="text-xs text-white/75">
                    {project.client} · {project.year}
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">{project.title}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* About Me, Services & Contact Section (transparent over scroll animation) */}
        <section
          id="services"
          className="mx-auto max-w-[1280px] px-6 md:px-12 pt-16 md:pt-24 pb-24 md:pb-32 border-t border-white/10"
        >
          <motion.div
            initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={revealTransition}
            className="max-w-2xl"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight uppercase text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
              ABOUT ME
            </h2>

            <p className="mt-6 text-base sm:text-lg md:text-xl leading-relaxed text-white/90 max-w-xl drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              Yishak is a high-impact Digital Marketing Specialist and Computer Science
              professional who bridges the gap between creative strategy and technical execution.
              With a solid foundation in Software Engineering and System Building, he doesn&apos;t
              just market brands—he leverages the power of data to generate real results. Yishak
              is passionate about using Past Data Marketing Analysis to build distinctive,
              data-driven brand identities.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => jumpToInlineContact()}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF7B29] to-[#FF5A1F] hover:from-[#ff8a3d] hover:to-[#ff6b35] text-zinc-950 font-bold text-xs sm:text-sm tracking-wide uppercase px-7 py-3.5 transition-all cursor-pointer shadow-[0_8px_28px_rgba(255,90,31,0.35)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                CONTACT ME
              </button>
            </div>
          </motion.div>

          {/* Lower Row: SERVICES (Left) + Contact Card (Right) */}
          <div className="mt-16 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
            {/* Services 01 - 05 */}
            <motion.div
              initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={revealTransition}
              className="lg:col-span-6"
            >
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase text-white text-center lg:text-left drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                SERVICES
              </h3>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/45 backdrop-blur-md divide-y divide-white/10">
                {DETAILED_SERVICES.map((service) => (
                  <button
                    key={service.number}
                    type="button"
                    onClick={() => jumpToInlineContact(service.title)}
                    className="w-full text-left p-5 sm:p-6 flex items-start gap-5 hover:bg-white/[0.04] transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF5A1F]"
                  >
                    <span className="text-2xl sm:text-3xl font-extrabold tabular-nums text-[#FF5A1F] leading-none pt-0.5 shrink-0">
                      {service.number}
                    </span>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold tracking-wide uppercase text-white group-hover:text-[#FF7B29] transition-colors">
                        {service.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Let's build something unforgettable. + Contact Form */}
            <motion.div
              id="contact"
              initial={prefersReducedMotion ? false : {opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{...revealTransition, delay: prefersReducedMotion ? 0 : 0.08}}
              className="lg:col-span-6 rounded-2xl border border-white/10 bg-black/50 backdrop-blur-md p-6 sm:p-8"
            >
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-snug">
                Let&apos;s build something <span className="italic font-normal">unforgettable.</span>
              </h3>

              {/* Phone & Telegram Cards */}
              <div className="mt-6 space-y-3">
                <a
                  href="tel:+251963970308"
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-4 py-3 transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white text-zinc-950 shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] text-white/55">Phone</span>
                    <span className="block text-sm font-medium text-white tabular-nums">
                      +251 963 970 308
                    </span>
                  </div>
                </a>

                <a
                  href="https://t.me/itachi12457"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-4 py-3 transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white text-zinc-950 shrink-0">
                    <TelegramIcon />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] text-white/55">Telegram</span>
                    <span className="block text-sm font-medium text-white">@itachi12457</span>
                  </div>
                </a>
              </div>

              {/* Embedded Message Form */}
              <div className="mt-6 rounded-xl border border-white/10 bg-black/40 p-4 sm:p-5">
                {!inlineSubmitted ? (
                  <form onSubmit={handleInlineSubmit} className="space-y-3">
                    <div>
                      <label htmlFor="inline-contact-name" className="sr-only">
                        Your name
                      </label>
                      <input
                        id="inline-contact-name"
                        type="text"
                        required
                        placeholder="Your name"
                        className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#FF5A1F]"
                      />
                    </div>
                    <div>
                      <label htmlFor="inline-contact-email" className="sr-only">
                        Email
                      </label>
                      <input
                        id="inline-contact-email"
                        type="email"
                        required
                        placeholder="Email"
                        className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#FF5A1F]"
                      />
                    </div>
                    <div>
                      <label htmlFor="inline-contact-message" className="sr-only">
                        Tell me about your project
                      </label>
                      <textarea
                        id="inline-contact-message"
                        rows={3}
                        required
                        value={inlineMessage}
                        onChange={(e) => setInlineMessage(e.target.value)}
                        placeholder="Tell me about your project..."
                        className="w-full rounded-lg border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#FF5A1F] resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-sm py-2.5 px-5 transition-colors cursor-pointer"
                    >
                      <span>Send message</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : (
                  <div className="py-6 text-center">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FF5A1F]">
                      Message Sent
                    </p>
                    <p className="mt-2 text-base font-medium text-white">
                      Thanks for reaching out — Yishak will get back to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setInlineSubmitted(false);
                        setInlineMessage('');
                      }}
                      className="mt-4 inline-flex items-center justify-center rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white/85 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                )}
              </div>

              {/* Direct Email, Location & Social Row */}
              <div className="mt-6 text-center space-y-3">
                <div>
                  <a
                    href="mailto:yishakjovani3@gmail.com"
                    className="block text-sm text-white/85 hover:text-white transition-colors"
                  >
                    yishakjovani3@gmail.com
                  </a>
                  <p className="mt-0.5 text-xs text-white/55">Addis Ababa, Ethiopia</p>
                </div>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <a
                    href="https://www.behance.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Behance"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white hover:text-zinc-950 text-xs font-bold transition-colors"
                  >
                    Bē
                  </a>
                  <a
                    href="https://dribbble.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Dribbble"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white hover:text-zinc-950 transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M8.5 4.2c3.2 4.3 5 9.1 5.6 15.6M3.8 10.6c5.4.2 10.4-1.1 14.9-4.1M5.5 18.2c3.8-4.2 8.7-6 15.3-5.2" />
                    </svg>
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white hover:text-zinc-950 transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white hover:text-zinc-950 text-xs font-bold transition-colors"
                  >
                    in
                  </a>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white hover:text-zinc-950 transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                </div>

                <p className="pt-1 text-xs text-white/60">Available for projects</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-white/10 bg-black/35 backdrop-blur-[3px]">
          <div className="mx-auto max-w-[1280px] px-6 md:px-12 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
            <span>yishak</span>
            <div className="flex items-center gap-6">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
                className="hover:text-white transition-colors"
              >
                Back to top
              </a>
              <button
                type="button"
                onClick={() => openContact()}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/70 text-white border border-white/15 hover:bg-black transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[3/4] bg-zinc-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs text-[#FF5A1F] font-medium">
                  {selectedProject.client} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-semibold tracking-tight text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-xs text-white/60">{selectedProject.discipline}</p>
                <p className="mt-5 text-sm leading-relaxed text-white/80">
                  {selectedProject.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = selectedProject.title;
                  setSelectedProject(null);
                  openContact(`Inquiry about ${title}`);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] hover:bg-[#ff6c36] text-white px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Start a similar project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Contact Modal */}
      {contactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-white/15 bg-zinc-950 p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact dialog"
              className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!modalSubmitted ? (
              <form onSubmit={handleModalSubmit} className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#FF5A1F]">Get in touch</p>
                  <h3
                    id="contact-modal-title"
                    className="mt-1 text-2xl font-semibold tracking-tight text-white"
                  >
                    Start a Conversation
                  </h3>
                </div>

                <div>
                  <label htmlFor="contact-name" className="block text-xs text-white/70 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs text-white/70 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs text-white/70 mb-1.5">
                    Project details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    defaultValue={contactSubject}
                    placeholder="Tell me about your brand, timeline, and goals..."
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#FF5A1F]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] hover:bg-[#ff6c36] text-white px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Send inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="py-6 text-center">
                <p className="text-xs font-medium text-[#FF5A1F]">Received</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Thanks for reaching out</h3>
                <p className="mt-2 text-sm text-white/70">
                  Your message has been logged. I&apos;ll respond within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-white text-zinc-950 px-6 py-2 text-sm font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
