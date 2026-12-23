import { Header, Footer, Enquiry, FAQ, OtherExperiences, Photo } from "./Studio.jsx";
import { images } from "./studioImages.js";

export default function EventPage() {
  return <><Header page="event" /><main id="main">
    <section className="wrap hero"><div className="hero-copy"><p className="eyebrow">Live photo mosaics for events in Ireland</p><h1>Bring your brand<br/><em>to life, together.</em></h1><p className="intro">Give guests, teams and communities a shared creative experience. Watch their individual photographs become a logo, brand image or artwork they helped create.</p><p className="hero-price">Tailored pricing for your event</p><div className="actions"><a href="#enquire" className="button">Request a proposal ↗</a><a className="text-link" href="#experience">Explore the experience ↓</a></div></div>
    <figure className="hero-figure"><Photo image={images.detail} eager /><figcaption>Example of the physical photo-tile experience.</figcaption></figure></section>
    <div className="benefit-strip"><div className="wrap"><span>Personalised artwork</span><span>Hands-on engagement</span><span>A lasting event keepsake</span></div></div>
    <section className="wrap section" id="experience"><div className="section-lead"><p className="eyebrow">Make it a shared moment</p><h2>One experience. Many possibilities.</h2></div><div className="step-grid"><article><h3>Team celebrations</h3><p>A collaborative activity for employee events, company milestones and staff parties.</p></article><article><h3>Brand activations</h3><p>Invite visitors to build a personalised branded image at an exhibition or launch.</p></article><article><h3>Community events</h3><p>Bring people together at festivals, fundraisers and club celebrations.</p></article></div></section>
    <section className="packages-section section"><div className="wrap story-section"><Photo image={images.reveal} /><div><p className="eyebrow">Designed for your event</p><h2>Build something worth keeping.</h2><p>We'll discuss artwork, anticipated participation, venue setup, time on site and how the finished mosaic will be handed over. Your proposal will reflect your individual requirements.</p><a href="#enquire" className="button">Request a tailored quote ↗</a></div></div></section>
    <FAQ items={[["Can we use our company logo?", "Yes. We'll discuss the main image, colours and design suitability in advance."], ["What does the setup require?", "Space, venue access, power and the setup plan will be agreed with you before the event."], ["How much does an event cost?", "Corporate events are quoted individually based on size, duration, location, staffing and branding."]]}/>
    <Enquiry type="event" /><OtherExperiences page="event" />
  </main><Footer /></>;
}
