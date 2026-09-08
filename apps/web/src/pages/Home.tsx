import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import {
  BriefcaseBusiness,
  Gift,
  Flower2,
  CalendarDays,
  Heart,
} from "lucide-react";

// Cloudinary URLs — f_auto,q_auto serves WebP/AVIF automatically + compresses
const CDN = "https://res.cloudinary.com/bsnpisbh/image/upload/f_auto,q_auto";

const HERO_IMG      = `${CDN}/mimi-shop/site/hero-img`;
const BUSINESS_CARD = `${CDN}/mimi-shop/site/business-card`;
const IN_LOVING_MEMORY = `${CDN}/mimi-shop/site/in-loving-memories`;
const OTHERS        = `${CDN}/mimi-shop/site/others`;
const SPECIAL_OCCASIONS = `${CDN}/mimi-shop/site/special-occasion`;

const magnetCategories = [
  {
    title: "Special Occasions",
    sub: "Personalized magnets for weddings, birthdays & celebrations",
    img: SPECIAL_OCCASIONS,
    icon: Heart,
    slug: "special-occasions",
  },
  {
    title: "For Your Business",
    sub: "Custom branded magnets that keep your business visible",
    img: BUSINESS_CARD,
    icon: BriefcaseBusiness,
    slug: "business",
  },
  {
    title: "In Loving Memory",
    sub: "Meaningful keepsake magnets to remember someone special",
    img: IN_LOVING_MEMORY,
    icon: Flower2,
    slug: "remembrance",
  },
  {
    title: "More to discover",
    sub: "Personalized gifts and creative extras, from tote bags to DIY kits and more.",
    img: OTHERS,
    icon: CalendarDays,
    slug: "calendar",
  },
];
export default function Home() {
  return (
    <>
      <SEO
        title="Personalized Magnets & Gifts"
        description="Custom photo magnets, tote bags and creative kits made in Poland. Perfect for weddings, birthdays, memorials and business branding."
        url="/"
      />
      <section className="bg-white min-h-[60vh] md:min-h-0 flex flex-col justify-center md:block">
        <div className="container grid md:grid-cols-2 items-center gap-8 py-10 md:py-14">
          <div className="text-center md:text-left">
            <h2 className="leading-tight">
              <span className="block serif text-[clamp(1.5rem,3vw,2.25rem)] text-muted font-normal mb-1">
                Your moments. Your ideas.
              </span>
              <span
                style={{ fontFamily: '"Parisienne", cursive' }}
                className="block text-[clamp(2.75rem,7vw,4.5rem)] leading-[1.1]"
              >
                Made to stick.
              </span>
            </h2>

            {/* supporting copy — clearly secondary */}
            <p className="max-w-sm text-[clamp(0.875rem,1.5vw,1rem)] text-muted mt-5 mx-auto md:mx-0">
              Personalized magnets for memories, celebrations and brands.
            </p>

            <Link
              className="btn btn-primary mt-7 inline-flex text-sm tracking-wide px-6 py-2.5"
              to="/shop"
            >
              Create your magnet →
            </Link>
          </div>
          <div className="flex items-center justify-center md:justify-end">
            <img
              className="w-[85%] md:w-[95%] max-w-none h-auto object-contain"
              src={HERO_IMG}
              alt="Hero"
            />
          </div>
        </div>
      </section>
      <section className="container py-12">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-taupe mb-2">
            Made for you
          </p>

          <h2 className="serif text-[clamp(1.75rem,4vw,2.25rem)]">
            Magnets for every moment
          </h2>

          <p className="text-sm text-muted mt-3">
            Create something personal, memorable and uniquely yours.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {magnetCategories.map(({ title, sub, img, icon: Icon, slug }) => (
            <Link to={`/magnets/${slug}`} className="card group" key={slug}>
              <div className="aspect-[4/3] overflow-hidden bg-sand">
                <img
                  src={img}
                  alt={title}
                  className="
                w-full h-full object-cover
                transition-transform duration-500
                group-hover:scale-[1.03]
              "
                  loading="lazy"
                />
              </div>

              <div className="p-5">
                <Icon size={21} className="mb-3 text-taupe" />

                <h3 className="serif text-xl">{title}</h3>

                <p className="text-xs text-muted mt-1 leading-relaxed">{sub}</p>

                <div className="text-xs mt-4 tracking-wide">EXPLORE →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section id="how" className="container py-14">
        <h2 className="serif text-[clamp(1.75rem,4vw,2.25rem)] text-center">
          How It Works
        </h2>
        <div className="grid md:grid-cols-4 gap-8 mt-10 text-center">
          {[
            ["1", "Choose a product", "Select the product, size and quantity."],
            ["2", "Add your design", "Upload your image or logo and add text."],
            ["3", "Place your order", "Choose delivery and complete payment."],
            [
              "4",
              "We take care of the rest",
              "We create, print and deliver with care.",
            ],
          ].map(([n, t, d]) => (
            <div key={n}>
              <div className="mx-auto w-9 h-9 rounded-full bg-blush grid place-items-center">
                {n}
              </div>
              <h3 className="mt-4 font-medium">{t}</h3>
              <p className="text-sm text-muted mt-2">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container bg-[#f4ebe6] grid md:grid-cols-2 items-center p-8 md:p-12">
        <div>
          <div className="flex items-center gap-3">
            <Gift />
            <h2 className="serif text-[clamp(1.75rem,4vw,2.25rem)]">
              Need larger quantities?
            </h2>
          </div>
          <p className="text-muted mt-4 max-w-xl">
            We offer attractive pricing for businesses, agencies, schools,
            restaurants and event organizers.
          </p>
          <Link className="btn btn-primary mt-6" to="/business">
            REQUEST A QUOTE
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-8 md:mt-0 text-sm">
          <div>
            <b>Custom quote</b>
            <p className="text-muted">Tailored to your needs</p>
          </div>
          <div>
            <b>Fast turnaround</b>
            <p className="text-muted">Clear timelines</p>
          </div>
          <div>
            <b>Full support</b>
            <p className="text-muted">From design to delivery</p>
          </div>
          <div>
            <b>Step-by-step help</b>
            <p className="text-muted">We assist at every stage</p>
          </div>
        </div>
      </section>
    </>
  );
}
