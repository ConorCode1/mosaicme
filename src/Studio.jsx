import { useState } from "react";
import { EMAIL, INSTAGRAM_URL, emailLink, weddingPackages, giftPackage } from "./siteConfig.js";
import { images } from "./studioImages.js";
import "./App.css";

export function Photo({ image, eager = false, ...props }) {
  return <img src={image.src} alt={image.alt} srcSet={image.small ? `${image.small} 760w, ${image.src} 1440w` : undefined}
    sizes="(max-width: 700px) 92vw, (max-width: 1200px) 46vw, 600px"
    loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} width="1448" height="1086" {...props} />;
}

function Mark() {
  return <span className="studio-mark" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>;
}

export function Header({ page }) {
  const [open, setOpen] = useState(false);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="studio-header" onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      <div className="wrap header-inner">
        <a className="wordmark" href="/" aria-label="Mosaic Studio home"><Mark /><span>Mosaic<span className="wordmark-studio"> Studio</span></span></a>
        <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "×" : "☰"}</span></button>
        <nav id="main-nav" aria-label="Main navigation" className={open ? "nav-open" : ""} onClick={() => setOpen(false)}>
          <a href="/#weddings" aria-current={page === "wedding" ? "page" : undefined}>Weddings</a>
          <a href="/events/" aria-current={page === "event" ? "page" : undefined}>Corporate events</a>
          <a href="/digital/" aria-current={page === "gift" ? "page" : undefined}>Photo gifts</a>
          <a href="/#about">About</a>
          <a className="button mobile-nav-action" href="#enquire">{page === "gift" ? "Start your mosaic" : page === "event" ? "Get a proposal" : "Check your date"} <span>↗</span></a>
        </nav>
        <a className="button header-action" href="#enquire">{page === "gift" ? "Start your mosaic" : page === "event" ? "Get a proposal" : "Check your date"} <span>↗</span></a>
      </div>
    </header>
  </>;
}

export function Footer() {
  return <footer className="studio-footer">
    <div className="wrap">
      <div className="footer-main">
        <div><a className="wordmark" href="/"><Mark />Mosaic Studio</a><p>Your moments. One bigger picture.</p></div>
        <div className="footer-links"><a href="/#weddings">Weddings</a><a href="/events/">Corporate events</a><a href="/digital/">Photo gifts</a><a href="/#about">About the studio</a></div>
        <div><p>Made with care in Ireland.</p><a href={`mailto:${EMAIL}`}>{EMAIL}</a>{INSTAGRAM_URL && <p><a href={INSTAGRAM_URL}>Instagram</a></p>}</div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Mosaic Studio</span><a href="#main">Back to top ↑</a></div>
    </div>
  </footer>;
}

export function FAQ({ items }) {
  return <section className="wrap section faq-section" id="questions">
    <div><p className="eyebrow">Good to know</p><h2>Frequently asked questions.</h2><p>Anything else? <a className="text-link" href={`mailto:${EMAIL}`}>Get in touch.</a></p></div>
    <div className="faq-list">{items.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
  </section>;
}

export function Enquiry({ type, selectedPackage = "", onPackageChange }) {
  const isGift = type === "gift";
  const isEvent = type === "event";
  const kind = isGift ? "digital mosaic" : isEvent ? "corporate event" : "wedding";
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  function submit(event) {
    event.preventDefault();
    const entries = Array.from(new FormData(event.currentTarget).entries());
    const lines = ["Hi Mosaic Studio,", "", `I'd like to enquire about a ${kind}.`, "", ...entries.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`), "", "Thank you!"];
    setDraft(lines.join("\n"));
    setCopied(false);
    window.location.href = emailLink(`Mosaic Studio | ${kind} enquiry`, lines);
  }

  return <section id="enquire" className="enquiry-section section">
    <span id="contact" />
    <div className="wrap enquiry-layout">
      <div className="enquiry-copy">
        <p className="eyebrow">{isGift ? "A gift made for them" : "Let's make something together"}</p>
        <h2>{isGift ? "Start your mosaic." : isEvent ? "Bring your people together." : "Let's check your date."}</h2>
        <p>{isGift ? "Tell us what you have in mind and when you need it. We’ll confirm your order and the best way to share your photographs." : isEvent ? "Share a few details about your event. We'll discuss the setup, options and a tailored quote." : "Tell us about your wedding. We'll confirm availability, artwork size, travel and your final quote."}</p>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
      <form className="enquiry-form" onSubmit={submit}>
        <div className="form-grid">
          <label>Your name<input name="Name" autoComplete="name" required /></label>
          <label>Email address<input name="Email" type="email" autoComplete="email" required /></label>
          {isEvent && <label>Company<input name="Company" autoComplete="organization" required /></label>}
          <label>{isGift ? "Date needed (optional)" : "Event date"}<input name={isGift ? "Date needed" : "Event date"} type="date" required={!isGift} /></label>
          {isGift ? <label>Occasion<input name="Occasion" placeholder="Anniversary, birthday…" /></label> : <>
            <label>Venue or county<input name="Location" placeholder="Undecided is fine" required /></label>
            <label>Approximate guests<select name="Guest numbers" defaultValue="" required><option value="" disabled>Select guest range</option><option>Under 75</option><option>75–150</option><option>150–250</option><option>250+</option><option>Not sure yet</option></select></label>
          </>}
          {!isGift && !isEvent && <label>Package<select name="Package" value={selectedPackage} onChange={event => onPackageChange(event.target.value)}><option value="">Help me choose</option>{weddingPackages.map(item => <option key={item.name} value={item.name}>{item.name} · from €{item.price}</option>)}</select></label>}
          <label className="full">Anything else? (optional)<textarea name="Message" rows="3" /></label>
        </div>
        <button className="button" type="submit">{isGift ? "Prepare order by email" : "Send enquiry by email"} <span>↗</span></button>
        <p className="form-help">This opens your email app with your details ready to send. {isGift && "Please wait for our reply before sharing your photos."}</p>
        {draft && <div className="draft" role="status"><p>Your email draft is ready. If your email app didn't open, copy the details and send them to {EMAIL}.</p><textarea aria-label="Prepared enquiry" readOnly value={draft} rows="5" /><button className="outline-button" type="button" onClick={async () => { try { await navigator.clipboard.writeText(draft); setCopied(true); } catch { setCopied(false); } }}>{copied ? "Copied" : "Copy enquiry"}</button></div>}
      </form>
    </div>
  </section>;
}

export function OtherExperiences({ page = "wedding" }) {
  const cards = [
    { type: "wedding", title: "Weddings", description: "A portrait of you, made by your guests.", href: "/", image: images.hero },
    { type: "event", title: "Corporate events", description: "Bring your team or your brand to life, one photo at a time.", href: "/events/", image: images.detail },
    { type: "gift", title: "Personalised photo gifts", description: `Their favourite memories, made into art. Digital mosaics from €${giftPackage.price}.`, href: "/digital/", image: images.gift },
  ];
  return <section className="wrap section other-section"><div className="section-lead"><p className="eyebrow">More ways to make a mosaic</p><h2>There's a picture for every occasion.</h2></div><div className="other-grid">{cards.filter(card => card.type !== page).map(card => <a className="experience-card" id={card.type === "gift" ? "digital-mosaics" : card.type === "event" ? "events" : undefined} href={card.href} key={card.type}><Photo image={card.image} /><div><h3>{card.title} <span>↗</span></h3><p>{card.description}</p></div></a>)}</div></section>;
}
