import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Image as ImageIcon,
  MapPin,
  Menu as MenuIcon,
  Minus,
  Phone,
  Plus,
  Star,
  X,
  MessageCircle,
  Clock,
  Copy,
  Utensils,
  Heart,
  PartyPopper,
  Building2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { business, photo, menus, galleries, reviews } from "./config";
const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["services", "Services"],
  ["menus", "Menus"],
  ["gallery", "Gallery"],
  ["reviews", "Reviews"],
  ["contact", "Contact"],
];
const services = [
  [
    "Weddings & receptions",
    "Plan wedding and reception catering with traditional Andhra dishes, multi-cuisine menus and buffet arrangements.",
    "wedding-food-counter",
    Heart,
  ],
  [
    "Birthdays & family functions",
    "Choose catering for birthdays, engagements, anniversaries, housewarming ceremonies and family gatherings.",
    "decorative-event-buffet",
    PartyPopper,
  ],
  [
    "Corporate & social events",
    "Discuss menu choices and buffet arrangements for corporate events, reunions and social gatherings.",
    "event-buffet-service",
    Building2,
  ],
  [
    "Live counters & buffets",
    "Explore live food counters, starters, refreshments, sweets and beautifully presented buffets.",
    "live-catering-chefs",
    Utensils,
  ],
] as const;
const CUSTOM_CATEGORY = "Customized Menu Cards";
const CUSTOM_ENQUIRY = "Customized designer menu card";
const customMenuPhotos = [
  ["Menu Card Stawbery_page-0001", CUSTOM_CATEGORY, "Strawberry theme menu card — front"],
  ["Menu Card Stawbery_page-0002", CUSTOM_CATEGORY, "Strawberry theme menu card — reverse"],
  ["Chanda Vari Menu Card_page-0001", CUSTOM_CATEGORY, "Chanda Vari personalized menu card"],
  ["Menu Card 30.07.2026_page-0001", CUSTOM_CATEGORY, "Floral menu card — front"],
  ["Menu Card 30.07.2026_page-0002", CUSTOM_CATEGORY, "Floral menu card — reverse"],
] as const;
const allGalleries = [...customMenuPhotos, ...galleries];
const categories = ["All", CUSTOM_CATEGORY, "Food", "Buffet", "Counters", "Events", "Drinks"];

// The images live in public/images. Retain their original names and try common
// extensions because Windows Explorer may hide the actual file extension.
const imageExtensions = ["webp", "jpg", "jpeg", "png", "avif", "WEBP", "JPG", "JPEG", "PNG", "AVIF"];
function GalleryPhoto({ slug, alt, lazy = true }: { slug: string; alt: string; lazy?: boolean }) {
  const [attempt, setAttempt] = useState(0);
  const isCustom = customMenuPhotos.some(([name]) => name === slug);
  if (!isCustom) return <img src={photo(slug)} alt={alt} loading={lazy ? "lazy" : "eager"} />;
  const names = slug.includes("Stawbery")
    ? [slug, slug.replace("Stawbery", "Strawbery"), slug.replace("Stawbery", "Strawberry")]
    : [slug];
  const candidates = names.flatMap((name) => imageExtensions.map((ext) =>
    `${import.meta.env.BASE_URL}images/${encodeURIComponent(name)}.${ext}`
  ));
  if (attempt >= candidates.length) {
    return <div className="custom-menu-missing" role="img" aria-label={`${alt} — image unavailable`}>
      <ImageIcon size={25} /><span>Menu card image unavailable</span><small>{slug}</small>
    </div>;
  }
  return <img src={candidates[attempt]} alt={alt} loading={lazy ? "lazy" : "eager"}
    onError={() => setAttempt((n) => n + 1)} />;
}

// Scoped additions so the existing style.css and config.ts can remain unchanged.
const customMenuStyles = `
  .custom-menu-section { display:grid; grid-template-columns:minmax(0,1fr); gap:28px; margin:42px 0 32px; padding:24px 18px; border:1px solid #d6c49a; border-radius:20px; background:linear-gradient(135deg,#fffdf6,#f4ead5); color:#10372c; }
  .custom-menu-section .eyebrow { color:#896725; }
  .custom-menu-section h3 { font-family:Georgia,serif; font-size:clamp(30px,4vw,49px); line-height:1.13; font-weight:500; margin:16px 0; }
  .custom-menu-section h3 em { color:#906b28; }
  .custom-menu-section p { color:#4b5c52; line-height:1.75; margin:12px 0; }
  .custom-menu-benefits { display:grid; gap:10px; list-style:none; padding:0; margin:20px 0; }
  .custom-menu-benefits li { display:flex; align-items:center; gap:10px; font-size:14px; }
  .custom-menu-benefits svg { flex-shrink:0; color:#896725; }
  .custom-menu-actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:22px; }
  .custom-menu-note { display:block; color:#5d655b; font-size:12px; line-height:1.6; margin-top:15px; }
  .custom-menu-preview { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; align-content:center; }
  .custom-menu-photo { display:block; width:100%; min-width:0; border:1px solid #dfd3b3; border-radius:12px; padding:0; overflow:hidden; background:#fff; color:#10372c; cursor:pointer; text-align:left; box-shadow:0 6px 20px #10372c12; }
  .custom-menu-photo:first-child { grid-column:1/-1; }
  .custom-menu-photo img { display:block; width:100%; aspect-ratio:4/3; height:auto; object-fit:contain; padding:7px; box-sizing:border-box; background:#fff; }
  .custom-menu-photo:first-child img { aspect-ratio:16/9; }
  .custom-menu-photo > span { display:flex; gap:8px; justify-content:space-between; align-items:center; padding:10px; font-size:12px; }
  .custom-menu-photo > span svg { flex-shrink:0; }
  .gallery .gallery-img.gallery-menu-card { background:#fff; }
  .gallery .gallery-img.gallery-menu-card img { object-fit:contain; background:#fff; padding:8px; box-sizing:border-box; }
  .custom-menu-missing { min-height:130px; padding:16px; color:#53645a; background:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; text-align:center; overflow-wrap:anywhere; }
  .custom-menu-missing small { font-size:11px; }
  .custom-menu-photo:focus-visible { outline:3px solid #906b28; outline-offset:3px; }
  @media(min-width:900px) { .custom-menu-section { grid-template-columns:minmax(0,1fr) minmax(0,1fr); align-items:center; gap:40px; padding:44px; } }
  @media(max-width:480px) { .custom-menu-actions { flex-direction:column; } .custom-menu-actions .button { width:100%; justify-content:center; } }
`;

const faq = [
  [
    "What catering services do you offer in Nellore?",
    "We offer catering for weddings, receptions, birthdays, corporate events, housewarming ceremonies and family functions. Explore our traditional Andhra and multi-cuisine menus, buffets and live food counters, and contact us to discuss your event.",
  ],
  [
    "How much does wedding catering in Nellore cost?",
    "Catering prices depend on the selected menu, guest count, venue and event arrangements. Share your requirements through the enquiry form or WhatsApp to request a personalized quotation.",
  ],
  [
    "Do you provide personalized menu cards for large catering orders?",
    "Yes. Sri Vigneswara Catering in Nellore provides customized menu cards for large catering orders. Explore our sample designs and discuss the theme, dish selection and order requirements with our catering team.",
  ],
  [
    "Can I explore the complete menus?",
    "Yes. All three original catalogues are available here to view or download.",
  ],
  [
    "Can I request a customized menu?",
    "Share your preferred dishes, event details and guest count with the catering team to discuss options.",
  ],
  [
    "How do I get a quotation?",
    "Fill in the enquiry form, then send the prepared message to our catering team on WhatsApp to request a quotation.",
  ],
  [
    "Does an enquiry confirm a booking?",
    "No. Availability, pricing and arrangements must be confirmed directly with the business.",
  ],
  [
    "Where is Sri Vigneswara Catering located?",
    "Near Mypadu Gate Centre, Nellore, Andhra Pradesh. Use the Google Maps section for directions.",
  ],
];
const pad = (n: number) => String(n).padStart(2, "0");
const WhatsAppIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M20.6 11.8a8.6 8.6 0 0 1-12.7 7.6L3 21l1.5-4.7A8.6 8.6 0 1 1 20.6 11.8Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M9 7.5c-.5-.6-1.4-.4-1.7.3-.8 1.7.7 4 2.3 5.6 1.5 1.5 4.3 3.1 5.9 2.1.6-.4.8-1.1.4-1.5l-1.8-1.1c-.4-.2-.7.5-1.1.7-.7.2-2.8-1.8-3-2.5-.1-.4.6-.7.6-1.2L9 7.5Z"
      fill="currentColor"
    />
  </svg>
);
function External({
  href,
  children,
  cls = "text-link",
}: {
  href: string;
  children: React.ReactNode;
  cls?: string;
}) {
  return (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}
function Head({
  tag,
  title,
  copy,
}: {
  tag: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="section-head">
      <span className="eyebrow">
        <i />
        {tag}
        <i />
      </span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
function Modal({
  title,
  close,
  children,
  wide = false,
}: {
  title: string;
  close: () => void;
  children: React.ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    el?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
      el?.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={"modal " + (wide ? "wide" : "")}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="modal-inner">
        <div className="modal-top">
          <h2>{title}</h2>
          <button
            className="icon-btn"
            aria-label="Close dialog"
            onClick={close}
          >
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export default function App() {
  const [navOpen, setNavOpen] = useState(false),
    [active, setActive] = useState("home"),
    [cat, setCat] = useState("All"),
    [limit, setLimit] = useState(8),
    [viewer, setViewer] = useState<number | null>(null),
    [page, setPage] = useState(1),
    [zoom, setZoom] = useState(1),
    [light, setLight] = useState<number | null>(null),
    [addressOpen, setAddressOpen] = useState(false),
    [selectedMenu, setSelectedMenu] = useState(""),
    [copied, setCopied] = useState(false),
    [policy, setPolicy] = useState<string | null>(null);
  const swipe = useRef(0);
  const filtered = allGalleries.filter((g) => cat === "All" || g[1] === cat);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    nav.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  const goForm = (name = "") => {
    setSelectedMenu(name);
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
  };
  const contact = (type: "Call" | "WhatsApp", message = "") => {
    if (type === "Call") {
      window.location.href = `tel:${business.phoneLink}`;
      return;
    }
    const text = message || "Namaste Sri Vigneswara Catering! I would like to enquire about catering services.";
    window.open(
      `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const msg = [
      "Namaste Sri Vigneswara Catering!",
      "I would like to enquire about catering services for my upcoming event.",
      ...[
        "Name",
        "Mobile",
        "Event",
        "Date",
        "Location",
        "Guests",
        "Menu",
        "Cuisine",
        "Budget",
        "Requirements",
      ].map((k) => `${k}: ${fd.get(k) || "Not specified"}`),
      "Please share available options and a quotation. Thank you.",
    ].join("\n");
    contact("WhatsApp", msg);
  };
  const menuPage = (n: number) => {
    if (viewer !== null) setPage(Math.max(1, Math.min(menus[viewer].pages, n)));
  };
  const galleryStep = (n: number) =>
    setLight((v) =>
      v === null ? null : (v + n + filtered.length) % filtered.length,
    );
  return (
    <>
      <style>{customMenuStyles}</style>
      <a className="skip" href="#home">
        Skip to content
      </a>
      <header>
        <div className="topbar">
          <span>
            <MapPin size={13} /> Mypadu Gate Centre · Nellore
          </span>
          <button onClick={() => contact("Call")}>
            <Phone size={13} /> {business.phone}
          </button>
        </div>
        <div className="nav wrap">
          <a className="brand" href="#home">
            <img src="/images/brand-mark.webp" alt="" width="43" height="43" />
            <span>
              Sri Vigneswara<small>C A T E R I N G</small>
            </span>
          </a>
          <nav className={navOpen ? "open" : ""} aria-label="Main navigation">
            {nav.map(([id, name]) => (
              <a
                key={id}
                className={active === id ? "active" : ""}
                href={"#" + id}
                onClick={() => setNavOpen(false)}
              >
                {name}
              </a>
            ))}
            <a
              href="#enquiry"
              className="button gold nav-quote"
              onClick={() => setNavOpen(false)}
            >
              Get a quote <ArrowUpRight size={15} />
            </a>
          </nav>
          <button
            className="icon-btn hamburger"
            aria-label={navOpen ? "Close menu" : "Open menu"}
            aria-expanded={navOpen}
            onClick={() => setNavOpen(!navOpen)}
          >
            {navOpen ? <X /> : <MenuIcon />}
          </button>
        </div>
      </header>
      <main>
        <section id="home" className="hero">
          <img
            className="hero-img"
            src={photo("grand-event-food-stations")}
            fetchPriority="high"
            alt="Illuminated Sri Vigneswara Catering event food stations in Nellore"
          />
          <div className="hero-shade" />
          <div className="wrap hero-content">
            <span className="hero-kicker">
              <i /> NELLORE · ANDHRA PRADESH
            </span>
            <h1>
              Sri Vigneswara
              <br />
              Catering <em>in Nellore</em>
            </h1>
            <p className="hero-tag">
              Great food. Grand celebrations.
              <br className="mobile-break" /> Timeless memories.
            </p>
            <p>
              Wedding and event catering in Nellore, with traditional Andhra
              delicacies, multi-cuisine menus and beautifully presented buffets.
            </p>
            <div className="hero-actions">
              <a href="#menus" className="button gold">
                Explore menus <ArrowDown size={17} />
              </a>
              <a href="#enquiry" className="button outline">
                Plan your event <ArrowUpRight size={17} />
              </a>
            </div>
            <a href="#reviews" className="hero-review">
              <span className="stars">★★★★★</span>
              <span>Selected Google guest reviews</span>
            </a>
          </div>
          <div className="hero-bottom wrap">
            <span>ROOTED IN TRADITION.</span>
            <span>SERVED WITH ELEGANCE.</span>
          </div>
        </section>
        <div className="trust-strip">
          <div className="wrap trust-grid">
            <div>
              <Utensils />
              <span>3 curated menus</span>
            </div>
            <div>
              <Sparkles />
              <span>Live food counters</span>
            </div>
            <div>
              <MapPin />
              <span>Nellore based</span>
            </div>
          </div>
        </div>
        <section className="section wrap about" id="about">
          <div className="about-photos">
            <img
              loading="lazy"
              src={photo("ornate-catering-counter")}
              alt="Decorated food counter at a catering event in Nellore"
            />
            <img
              loading="lazy"
              src={photo("live-catering-chefs")}
              alt="Sri Vigneswara Catering team preparing food at live counters"
            />
            <span className="about-label">
              Made for
              <br />
              <em>celebrations</em>
            </span>
          </div>
          <div className="about-copy">
            <span className="eyebrow left">
              <i /> THE ART OF HOSPITALITY
            </span>
            <h2>
              Wedding &amp; event catering
              <br />
              <em>in Nellore.</em>
            </h2>
            <p>
              Looking for the best caterers in Nellore for your wedding or
              family function? Explore Sri Vigneswara Catering, also known as
              Sri Vigneshwara Catering. Based near Mypadu Gate Centre, we provide
              catering services for weddings, receptions, birthdays, corporate
              events and traditional family celebrations in Nellore, Andhra Pradesh.
            </p>
            <p>
              Our <a href="#menus" className="text-link">catering menus</a> bring
              together traditional Andhra and Telugu dishes, South Indian and
              North Indian favourites, starters, sweets and multi-cuisine choices.
              Explore our live food counters, buffet arrangements and
              <a href="#custom-menu-cards" className="text-link"> personalized menu cards</a>
              {" "}for large catering orders. Compare menu options and discuss your
              guest count, budget and event requirements with our team.
            </p>
            <a href="#services" className="text-link">
              Explore catering services <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
        <section id="services" className="section tint">
          <div className="wrap">
            <Head
              tag="FOR EVERY OCCASION"
              title="Catering services for every occasion."
              copy="From weddings and receptions to birthdays, corporate events and traditional functions, explore catering services in Nellore. Discuss availability and arrangements with our team."
            />
            <div className="services">
              {services.map(([name, desc, img, Icon]) => (
                <article className="service" key={name}>
                  <img
                    loading="lazy"
                    src={photo(img)}
                    alt={name + " catering arrangements in Nellore"}
                  />
                  <div className="service-body">
                    <Icon size={20} />
                    <h3>{name}</h3>
                    <p>{desc}</p>
                    <a href="#enquiry" className="text-link">
                      Enquire <ArrowUpRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="occasion-panel">
              <figure className="occasion-poster">
                <img
                  src="/images/sri-vigneswara-catering-occasions.webp"
                  loading="lazy"
                  width="688"
                  height="687"
                  alt="Sri Vigneswara Catering brochure featuring weddings, receptions, corporate events, birthdays, reunions, thread ceremonies, housewarming and anniversaries"
                />
              </figure>
              <div className="occasion-copy">
                <span className="eyebrow left">
                  <i /> CELEBRATE EVERY MILESTONE
                </span>
                <h3>
                  Every occasion has <em>its own flavour.</em>
                </h3>
                <p>
                  From sacred family traditions to joyful reunions and
                  professional gatherings, explore catering for the occasions
                  highlighted in our event brochure.
                </p>
                <ul className="occasion-list">
                  {[
                    "Wedding",
                    "Reception",
                    "Corporate event",
                    "Birthday party",
                    "Reunion party",
                    "Thread ceremony",
                    "Housewarming",
                    "Anniversary party",
                  ].map((event) => (
                    <li key={event}>
                      <Check size={16} />
                      {event}
                    </li>
                  ))}
                </ul>
                <a href="#enquiry" className="button green">
                  Plan your occasion <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="menus" className="section wrap">
          <Head
            tag="THE MENU COLLECTION"
            title="Andhra & multi-cuisine catering menus."
            copy="Browse and download our three catering menu catalogues — 81 pages of traditional Telugu, South Indian, North Indian and multi-cuisine options for your event."
          />
          <div className="menu-grid">
            {menus.map((m, i) => (
              <article className="menu-card" key={m.slug}>
                <button
                  className="menu-cover"
                  onClick={() => {
                    setViewer(i);
                    setPage(1);
                    setZoom(1);
                  }}
                  aria-label={"View " + m.name}
                >
                  <img
                    loading="lazy"
                    src={`/images/${m.slug}-cover.webp`}
                    alt={m.name + " catering menu catalogue cover"}
                  />
                  <span className="menu-number">0{i + 1}</span>
                  <span className="page-count">{m.pages} pages</span>
                </button>
                <div className="menu-body">
                  <h3>{m.name}</h3>
                  <p>{m.desc}</p>
                  <div className="menu-actions">
                    <button
                      className="button green"
                      onClick={() => {
                        setViewer(i);
                        setPage(1);
                        setZoom(1);
                      }}
                    >
                      View menu <ArrowUpRight size={15} />
                    </button>
                    <a
                      className="icon-btn bordered"
                      href={`/menus/${m.slug}.pdf`}
                      download
                      aria-label={"Download " + m.name}
                    >
                      <Download size={20} />
                    </a>
                  </div>
                  <button className="text-link" onClick={() => goForm(m.name)}>
                    Enquire about this menu <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="custom-menu-section" id="custom-menu-cards">
            <div className="custom-menu-content">
              <span className="eyebrow left"><i /> PERSONALIZED FOR YOUR CELEBRATION</span>
              <h3>Customized menu cards.<br /><em>Your signature menu.</em></h3>
              <p>
                Make your grand celebration truly yours. Sri Vigneswara Catering
                in Nellore offers beautifully designed, personalized menu cards
                for large catering orders — a thoughtful finishing touch for
                weddings, receptions and memorable family occasions.
              </p>
              <p>
                Explore creative strawberry-inspired designs, distinctive
                personalized cards and elegant floral themes that complement
                your celebration and showcase your selected dishes.
              </p>
              <ul className="custom-menu-benefits">
                {[
                  "Personalized menu card designs",
                  "Creative themes and elegant presentation",
                  "Customized dish selections",
                  "Available for large catering orders",
                ].map((item) => <li key={item}><Check size={18} />{item}</li>)}
              </ul>
              <div className="custom-menu-actions">
                <a href="#gallery" className="button green" onClick={() => {
                  setCat(CUSTOM_CATEGORY); setLimit(8); setLight(null);
                }}>Explore designs <ArrowUpRight size={17} /></a>
                <button type="button" className="button light" onClick={() => goForm(CUSTOM_ENQUIRY)}>
                  Request custom menu <ArrowRight size={17} />
                </button>
              </div>
              <small className="custom-menu-note">Discuss design options, availability and order requirements with the catering team.</small>
            </div>
            <div className="custom-menu-preview">
              {[0, 2, 3].map((index) => {
                const [slug, , label] = customMenuPhotos[index];
                return <button type="button" key={slug} className="custom-menu-photo"
                  aria-label={`View ${label}`} onClick={() => {
                    setCat(CUSTOM_CATEGORY); setLimit(8); setLight(index);
                  }}>
                  <GalleryPhoto key={slug} slug={slug} alt={`${label} — Sri Vigneswara Catering, Nellore`} />
                  <span>{label}<ArrowUpRight size={15} /></span>
                </button>;
              })}
            </div>
          </div>
          <div className="flavours">
            <h3>Explore the flavours</h3>
            <p>
              Traditional Telugu · South Indian · North Indian · Chinese ·
              Italian · Chaat · Sweets
            </p>
            <div className="chips">
              {[
                "Gongura biryani",
                "Jackfruit biryani",
                "Paneer tikka",
                "Butter naan",
                "Masala dosa",
                "Pani puri",
                "Bobbatlu",
                "Poornalu",
                "Kaju katli",
                "Payasam",
              ].map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
            <p className="muted">
              Contact the catering team for menu customization and pricing.
            </p>
          </div>
        </section>
        <section id="gallery" className="section dark">
          <div className="wrap">
            <Head
              tag="THE GALLERY"
              title="Our catering gallery."
              copy="Explore our catering photographs from Nellore: food, buffet counters, live stations, event arrangements and personalized menu cards."
            />
            <div className="filters" aria-label="Gallery categories">
              {categories.map((c) => (
                <button
                  className={cat === c ? "selected" : ""}
                  aria-pressed={cat === c}
                  key={c}
                  onClick={() => {
                    setCat(c);
                    setLimit(8);
                    setLight(null);
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="gallery">
              {filtered.slice(0, limit).map(([slug, group, label], i) => (
                <button
                  key={slug}
                  className={`gallery-img${group === CUSTOM_CATEGORY ? " gallery-menu-card" : ""}`}
                  onClick={() => setLight(i)}
                  aria-label={"Open " + label}
                >
                  <GalleryPhoto
                    key={slug}
                    slug={slug}
                    alt={`${label} — Sri Vigneswara Catering, Nellore`}
                  />
                  <span>
                    {label}
                    <ImageIcon size={16} />
                  </span>
                </button>
              ))}
            </div>
            {limit < filtered.length && (
              <div className="center">
                <button
                  className="button outline"
                  onClick={() => setLimit((l) => l + 8)}
                >
                  Load more photos <Plus size={17} />
                </button>
              </div>
            )}
          </div>
        </section>
        <section className="section wrap">
          <Head tag="THE LITTLE DETAILS" title="Tradition, taste & elegance." />
          <div className="features">
            {[
              [
                "Traditional flavours",
                "Regional Andhra and Telugu menu selections.",
              ],
              [
                "Plenty of choice",
                "Three extensive menu catalogues to explore.",
              ],
              [
                "Beautiful presentation",
                "Explore the arrangements in our gallery.",
              ],
              [
                "Thoughtful planning",
                "Discuss dishes, guest count and event requirements.",
              ],
            ].map(([a, b]) => (
              <div key={a}>
                <span className="feature-icon">
                  <Check size={23} />
                </span>
                <h3>{a}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="reviews" className="section tint">
          <div className="wrap">
            <Head
              tag="GOOGLE CUSTOMER REVIEWS"
              title="Customer reviews & catering experiences."
              copy="Three five-star experiences shared by customers on Google."
            />
            <div className="google-summary">
              <span className="google-g" aria-label="Google">
                G
              </span>
              <div>
                <strong>Google reviews</strong>
                <span>
                  {business.rating ? `${business.rating} / 5 · ` : ""}
                  {business.count} reviews{" "}
                  {business.rating
                    ? "(configured listing data)"
                    : "(supplied count)"}
                </span>
              </div>
              <External href={business.reviews}>View on Google</External>
            </div>
            <div className="reviews">
              {reviews.map((r) => (
                <article className="review" key={r.name}>
                  <div className="review-person">
                    <span className="avatar">{r.initials}</span>
                    <div>
                      <h3>{r.name}</h3>
                      <small>{r.meta}</small>
                    </div>
                    <span className="google-g mini" aria-label="Google">
                      G
                    </span>
                  </div>
                  <div className="stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <p>{r.text}</p>
                  <External href={business.reviews}>
                    Read more on Google Maps
                  </External>
                </article>
              ))}
            </div>
            <p className="review-note">
              Summaries of the supplied Google review screenshots, not a live
              review feed. Visit the Google Maps listing and select Reviews for
              the original full reviews.
            </p>
            <div className="center">
              <External href={business.reviews} cls="button green">
                Read all reviews on Google Maps
              </External>
            </div>
          </div>
        </section>
        <section id="enquiry" className="section wrap enquiry">
          <div className="enquiry-intro">
            <span className="eyebrow left">
              <i /> PLAN YOUR CELEBRATION
            </span>
            <h2>
              Let's make your day <em>deliciously memorable.</em>
            </h2>
            <p>
              Tell us about your occasion, preferred menu and guest count.
              Prepare a message to discuss catering options and a quotation.
            </p>
            <img
              loading="lazy"
              src={photo("premium-outdoor-food-counter")}
              alt="Outdoor catering buffet arrangement for a special event"
            />
            <span className="enquiry-caption">
              <ShieldCheck size={18} /> An enquiry is not a confirmed booking.
            </span>
          </div>
          <form onSubmit={submit} className="form">
            <h3>Request a catering quote in Nellore</h3>
            <div className="form-grid">
              <label>
                Full name
                <input
                  name="Name"
                  placeholder="Your name"
                  required
                  autoComplete="off"
                />
              </label>
              <label>
                Mobile number
                <input
                  name="Mobile"
                  type="tel"
                  inputMode="tel"
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  required
                  autoComplete="off"
                />
              </label>
              <label>
                Event type
                <select name="Event" required defaultValue="">
                  <option value="" disabled>
                    Select occasion
                  </option>
                  {[
                    "Wedding",
                    "Reception",
                    "Engagement",
                    "Birthday",
                    "Anniversary",
                    "Corporate event",
                    "Housewarming",
                    "Thread ceremony",
                    "Reunion party",
                    "Traditional function",
                    "Other",
                  ].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Event date
                <input name="Date" type="date" required />
              </label>
              <label>
                Event location
                <input name="Location" placeholder="City or venue" required />
              </label>
              <label>
                Expected guests
                <input
                  name="Guests"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="e.g. 250"
                  required
                />
              </label>
              <label>
                Preferred menu
                <select
                  name="Menu"
                  value={selectedMenu}
                  onChange={(e) => setSelectedMenu(e.target.value)}
                >
                  <option value="">Not decided yet</option>
                  {menus.map((m) => (
                    <option key={m.slug}>{m.name}</option>
                  ))}
                  <option>Customized menu</option>
                  <option value={CUSTOM_ENQUIRY}>{CUSTOM_ENQUIRY}</option>
                </select>
              </label>
              <label>
                Cuisine preference
                <select name="Cuisine">
                  <option>Not decided yet</option>
                  <option>Traditional Andhra</option>
                  <option>South Indian</option>
                  <option>North Indian</option>
                  <option>Multi-cuisine</option>
                </select>
              </label>
              <label className="full">
                Estimated budget (optional)
                <input name="Budget" placeholder="Your budget range" />
              </label>
              <label className="full">
                Additional requirements (optional)
                <textarea
                  name="Requirements"
                  rows={3}
                  placeholder="Tell us about your event…"
                />
              </label>
            </div>
            <label className="consent">
              <input type="checkbox" required />
              <span>
                I agree to share the details I entered with WhatsApp to contact
                Sri Vigneswara Catering. I understand that I must send the
                prepared message in WhatsApp and that an enquiry is not a
                confirmed booking.
              </span>
            </label>
            <button className="button green submit" type="submit">
              <WhatsAppIcon /> Get quote via WhatsApp <ArrowUpRight size={17} />
            </button>
          </form>
        </section>
        <section id="faq" className="section tint">
          <div className="wrap faq">
            <Head tag="NEED TO KNOW" title="Catering in Nellore: frequently asked questions" />
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={19} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="contact" className="section wrap">
          <Head tag="VISIT & CONNECT" title="Contact your local caterers in Nellore." />
          <div className="location">
            <div className="location-info">
              <h3>Sri Vigneswara Catering</h3>
              <p>
                <MapPin />{" "}
                <span>
                  {business.address}
                  <br />
                  Plus Code: F273+V4
                </span>
              </p>
              <p>
                <Phone />{" "}
                <button className="plain" onClick={() => contact("Call")}>
                  {business.phone}
                </button>
              </p>
              <p>
                <Clock />{" "}
                <span>Open 24 hours · supplied listing information</span>
              </p>
              <div className="location-actions">
                <External href={business.directions} cls="button green">
                  Get directions
                </External>
                <button
                  className="button light"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(business.address);
                      setCopied(true);
                    } catch {
                      setAddressOpen(true);
                    }
                  }}
                >
                  <Copy size={16} />
                  {copied ? "Copied" : "Copy address"}
                </button>
              </div>
              <External href={business.maps}>View on Google Maps</External>
            </div>
            <iframe
              src={business.embed}
              title="Google Maps location of Sri Vigneswara Catering in Nellore"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
        <section className="final-cta dark">
          <img src={photo("wedding-food-counter")} alt="" loading="lazy" />
          <div className="wrap">
            <span className="eyebrow">
              <i /> CELEBRATE WITH US <i />
            </span>
            <h2>
              Your special day deserves
              <br />
              <em>a special feast.</em>
            </h2>
            <a href="#enquiry" className="button gold">
              Plan my celebration <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap footer-grid">
          <div>
            <a className="brand" href="#home">
              <img
                src="/images/brand-mark.webp"
                alt=""
                width="43"
                height="43"
              />
              <span>
                Sri Vigneswara<small>C A T E R I N G</small>
              </span>
            </a>
            <p>
              Wedding, reception and event catering.
              <br />
              Nellore, Andhra Pradesh.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            {nav.slice(1).map(([id, n]) => (
              <a key={id} href={"#" + id}>
                {n}
              </a>
            ))}
          </div>
          <div>
            <h3>Connect</h3>
            <button onClick={() => contact("Call")}>{business.phone}</button>
            <button onClick={() => contact("WhatsApp")}>
              WhatsApp enquiry
            </button>
            <a href={business.maps} target="_blank" rel="noreferrer">
              Google Maps
            </a>
            <a href={business.reviews} target="_blank" rel="noreferrer">
              Google reviews
            </a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© Sri Vigneswara Catering. All rights reserved.</span>
          <button onClick={() => setPolicy("Privacy")}>Privacy</button>
          <button onClick={() => setPolicy("Terms")}>Terms</button>
        </div>
        <div className="wrap developer-credit">
          <div className="developer-lockup">
            <img
              src="/images/ma-innovex-technologies-logo.webp"
              alt="MA monogram"
              width="540"
              height="357"
              loading="lazy"
            />
            <div>
              <span className="developer-label">Developed by</span>
              <strong>MA Innovex Technologies</strong>
            </div>
          </div>
        </div>
      </footer>
      <div className="floating">
        <button
          className="float call"
          onClick={() => contact("Call")}
          aria-label="Call Sri Vigneswara Catering"
          title="Call us"
        >
          <Phone size={23} />
        </button>
        <button
          className="float whatsapp"
          onClick={() => contact("WhatsApp")}
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
        >
          <WhatsAppIcon size={27} />
        </button>
      </div>
      {viewer !== null && (
        <Modal title={menus[viewer].name} close={() => setViewer(null)} wide>
          <div className="viewer-toolbar">
            <button
              className="icon-btn"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => menuPage(page - 1)}
            >
              <ChevronLeft />
            </button>
            <span>
              {page} / {menus[viewer].pages}
            </span>
            <button
              className="icon-btn"
              aria-label="Next page"
              disabled={page === menus[viewer].pages}
              onClick={() => menuPage(page + 1)}
            >
              <ChevronRight />
            </button>
            <button
              className="icon-btn"
              aria-label="Zoom out"
              disabled={zoom <= 1}
              onClick={() => setZoom((z) => Math.max(1, z - 0.25))}
            >
              <Minus />
            </button>
            <button
              className="icon-btn"
              aria-label="Zoom in"
              disabled={zoom >= 2.5}
              onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
            >
              <Plus />
            </button>
            <a
              className="icon-btn"
              href={`/menus/${menus[viewer].slug}.pdf`}
              download
              aria-label="Download original PDF"
            >
              <Download />
            </a>
          </div>
          <div
            className="page-stage"
            onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const delta = swipe.current - e.changedTouches[0].clientX;
              if (zoom === 1 && Math.abs(delta) > 45)
                menuPage(page + (delta > 0 ? 1 : -1));
            }}
          >
            <img
              style={{
                width: `${zoom * 100}%`,
                maxWidth: zoom === 1 ? "850px" : "none",
              }}
              src={`/menus/${menus[viewer].slug}/${pad(page)}.webp`}
              alt={`${menus[viewer].name}, page ${page}`}
            />
          </div>
        </Modal>
      )}
      {light !== null && filtered[light] && (
        <Modal title={filtered[light][2]} close={() => setLight(null)} wide>
          <div
            className="light-stage"
            onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const delta = swipe.current - e.changedTouches[0].clientX;
              if (Math.abs(delta) > 45) galleryStep(delta > 0 ? 1 : -1);
            }}
          >
            <GalleryPhoto key={filtered[light][0]} slug={filtered[light][0]}
              alt={filtered[light][2]} lazy={false} />
          </div>
          <div className="viewer-toolbar">
            <button
              className="icon-btn"
              onClick={() => galleryStep(-1)}
              aria-label="Previous photo"
            >
              <ArrowLeft />
            </button>
            <span>
              {light + 1} / {filtered.length}
            </span>
            <button
              className="icon-btn"
              onClick={() => galleryStep(1)}
              aria-label="Next photo"
            >
              <ArrowRight />
            </button>
          </div>
        </Modal>
      )}
      {addressOpen && (
        <Modal title="Business address" close={() => setAddressOpen(false)}>
          <div className="notice">
            <p>Copy or select the address below.</p>
            <pre>{business.address}</pre>
            <button className="button green" onClick={() => setAddressOpen(false)}>
              Close
            </button>
          </div>
        </Modal>
      )}
      {policy && (
        <Modal title={policy} close={() => setPolicy(null)}>
          <div className="notice">
            <p>
              {policy === "Privacy"
                ? "This website does not store your enquiry form details in a database. When you submit the form, your entered details are included in a WhatsApp link so you can send the message to Sri Vigneswara Catering. WhatsApp and the embedded Google Maps service may process information under their own privacy policies. Contact the catering team for enquiries about how they use your information."
                : "This website provides catering information and enquiry options. Menu availability, pricing and booking terms must be confirmed directly with the business. Sending a WhatsApp enquiry does not confirm a booking or payment."}
            </p>
            <button className="button green" onClick={() => setPolicy(null)}>
              Close
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
