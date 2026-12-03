import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { useAuth } from "@clerk/react";
import { api } from "../lib/api";
import SEO from "../components/SEO";
import { BriefcaseBusiness, Gift, Flower2, CalendarDays, Heart } from "lucide-react";
import { useLang } from "../context/LanguageContext";
import tr from "../lib/translations";

// Cloudinary URLs — f_auto,q_auto serves WebP/AVIF automatically + compresses
const CDN = "https://res.cloudinary.com/bsnpisbh/image/upload/f_auto,q_auto";

const HERO_IMG         = `${CDN}/mimi-shop/site/hero-img`;
const BUSINESS_CARD    = `${CDN}/mimi-shop/site/business-card`;
const IN_LOVING_MEMORY = `${CDN}/mimi-shop/site/in-loving-memories`;
const OTHERS           = `${CDN}/mimi-shop/site/others`;
const SPECIAL_OCCASIONS = `${CDN}/mimi-shop/site/special-occasion`;

const CATEGORY_ICONS = [Heart, BriefcaseBusiness, Flower2, CalendarDays];
const CATEGORY_IMGS  = [SPECIAL_OCCASIONS, BUSINESS_CARD, IN_LOVING_MEMORY, OTHERS];
const CATEGORY_KEYS  = [
  tr.home.categories.specialOccasions,
  tr.home.categories.forBusiness,
  tr.home.categories.inLovingMemory,
  tr.home.categories.moreToDiscover,
] as const;

export default function Home() {
  const { t } = useLang();
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-step-reveal])");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("reveal-ready");
    const revealTimers: number[] = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });

    elements.forEach((element) => observer.observe(element));
    const sequences = document.querySelectorAll<HTMLElement>("[data-step-sequence]");
    const sequenceObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const items = (entry.target as HTMLElement).querySelectorAll<HTMLElement>("[data-step-reveal]");
        const stagger = (entry.target as HTMLElement).dataset.stepSequence === "bulk" ? 750 : 900;
        items.forEach((item, index) => {
          revealTimers.push(window.setTimeout(() => item.classList.add("is-visible"), index * stagger));
        });
        sequenceObserver.unobserve(entry.target);
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -5% 0px" });
    sequences.forEach((sequence) => sequenceObserver.observe(sequence));
    return () => {
      observer.disconnect();
      sequenceObserver.disconnect();
      revealTimers.forEach(window.clearTimeout);
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  useEffect(() => {
    if (!isLoaded || !isSignedIn) {
      setIsAdmin(false);
      return;
    }
    let cancelled = false;
    getToken()
      .then((token) => token ? api<{ user: { role: string } }>("/auth/me", {}, token) : null)
      .then((data) => { if (!cancelled) setIsAdmin(data?.user.role === "admin"); })
      .catch(() => { if (!cancelled) setIsAdmin(false); });
    return () => { cancelled = true; };
  }, [getToken, isLoaded, isSignedIn]);

  return (
    <>
      <SEO
        title="Personalized Magnets & Gifts"
        description="Custom photo magnets, tote bags and creative kits made in Poland. Perfect for weddings, birthdays, memorials and business branding."
        url="/"
      />

      {/* Hero */}
      <section className="bg-white min-h-[60vh] md:min-h-0 flex flex-col justify-center md:block">
        <div className="container grid md:grid-cols-2 items-center gap-8 py-10 md:py-14">
          <div className="text-center md:text-left" data-reveal data-hero-reveal="copy">
            <h2 className="leading-tight">
              <span className="block serif text-[clamp(1.5rem,3vw,2.25rem)] text-muted font-normal mb-1">
                {t(tr.home.heroTagline)}
              </span>
              <span
                style={{ fontFamily: '"Parisienne", cursive' }}
                className="block text-[clamp(2.75rem,7vw,4.5rem)] leading-[1.1]"
              >
                {t(tr.home.heroTitle)}
              </span>
            </h2>
            <p className="max-w-sm text-[clamp(0.875rem,1.5vw,1rem)] text-muted mt-5 mx-auto md:mx-0">
              {t(tr.home.heroSub)}
            </p>
            <Link
              className="btn btn-primary group mt-7 inline-flex text-sm tracking-wide px-6 py-2.5"
              to="/shop"
            >
              {t(tr.home.heroBtn)}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="cta-arrow ml-2 size-4 shrink-0">
                <path className="cta-arrow__shaft" d="M4 12h15" />
                <path className="cta-arrow__chevron" d="m10 7 5 5-5 5" />
              </svg>
            </Link>
            {isAdmin && (
              <Link className="btn mt-3 inline-flex text-sm tracking-wide px-6 py-2.5" to="/admin">
                {t(tr.home.adminPanel)}
              </Link>
            )}
          </div>
          <div className="flex items-center justify-center md:justify-end" data-reveal data-hero-reveal="image">
            <img
              className="w-[85%] md:w-[95%] max-w-none h-auto object-contain"
              src={HERO_IMG}
              alt="Hero"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container py-12">
        <div className="text-center mb-8" data-reveal data-category-reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-taupe mb-2">
            {t(tr.home.categoriesLabel)}
          </p>
          <h2 className="serif text-[clamp(1.75rem,4vw,2.25rem)]">
            {t(tr.home.categoriesTitle)}
          </h2>
          <p className="text-sm text-muted mt-3">
            {t(tr.home.categoriesSub)}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORY_KEYS.map((cat, i) => {
            const Icon = CATEGORY_ICONS[i];
            return (
              <div className="card group overflow-hidden rounded-lg" key={i} data-reveal data-category-reveal style={{ "--reveal-delay": `${i * 130}ms` } as CSSProperties}>
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-sand">
                  <img
                    src={CATEGORY_IMGS[i]}
                    alt={t(cat.title)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <Icon size={21} className="mb-3 text-taupe" />
                  <h3 className="serif text-xl">{t(cat.title)}</h3>
                  <p className="text-xs text-muted mt-1 leading-relaxed">{t(cat.sub)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="container py-14">
        <h2 className="serif text-[clamp(1.75rem,4vw,2.25rem)] text-center" data-reveal>
          {t(tr.home.howItWorksTitle)}
        </h2>
        <div className="grid md:grid-cols-4 gap-8 mt-10 text-center" data-step-sequence>
          {tr.home.steps.map((step, i) => (
            <div className="relative" key={i} data-reveal data-step-reveal>
              <div className="mx-auto w-9 h-9 rounded-full bg-blush grid place-items-center">
                {i + 1}
              </div>
              <h3 className="mt-4 font-medium">{t(step.title)}</h3>
              <p className="text-sm text-muted mt-2">{t(step.desc)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bulk CTA */}
      <section className="container bg-[#f4ebe6] grid md:grid-cols-2 items-center p-8 md:p-12" data-step-sequence="bulk">
        <div data-reveal data-step-reveal="bulk-copy">
          <div className="flex items-center gap-3">
            <Gift />
            <h2 className="serif text-[clamp(1.75rem,4vw,2.25rem)]">
              {t(tr.home.bulkTitle)}
            </h2>
          </div>
          <p className="text-muted mt-4 max-w-xl">{t(tr.home.bulkSub)}</p>
          <Link className="btn btn-primary mt-6" to="/business">
            {t(tr.home.bulkBtn)}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-8 md:mt-0 text-sm" data-reveal data-step-reveal="bulk-details">
          {tr.home.bulkFeatures.map((f, i) => (
            <div key={i}>
              <b>{t(f.title)}</b>
              <p className="text-muted">{t(f.sub)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
