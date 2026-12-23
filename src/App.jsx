import { useState } from "react";
import { Header, Footer, Photo, FAQ, Enquiry, OtherExperiences } from "./Studio.jsx";
import { images } from "./studioImages.js";
import { weddingPackages } from "./siteConfig.js";

const questions = [
  ["Can we choose the main picture?", "Absolutely. Choose a favourite portrait of the two of you and we’ll help you find an image that works beautifully as a mosaic."],
  ["What if not all our guests take a photo?", "We’ll discuss your guest count, board layout and a plan for completing the mosaic before the event, including whether to prepare additional photos in advance."],
  ["Do we keep the finished artwork?", "Yes. Your finished physical mosaic is yours to take home. We'll agree the dimensions, finish and handover arrangements before your wedding."],
  ["What does our venue need?", "We'll discuss space, power, access and setup with you in advance. Share the venue in your enquiry so we can advise on a suitable setup."],
  ["Where in Ireland do you travel?", "Tell us your date and venue or county. We'll confirm availability and any travel costs as part of your quote."],
  ["Can we order a mosaic without a wedding?", "Yes. Our personalised digital mosaics are available separately, and we also offer live experiences for other events."],
];

function Packages({ onSelect }) {
  return <section className="packages-section section" id="pricing">
    <div className="wrap">
      <div className="section-lead centered"><p className="eyebrow">Wedding packages</p><h2>Make it your own.</h2><p>Choose an experience to suit your celebration. We'll confirm the details and final price for your venue and guest numbers.</p></div>
      <div className="packages-grid">{weddingPackages.map((item, index) => <article className={index === 1 ? "package featured" : "package"} key={item.name}>
        {index === 1 && <span className="package-label">Signature experience</span>}
        <h3>{item.name}</h3><div className="package-price"><span>From</span> €{item.price}</div>
        <ul><li>{item.duration} of live mosaic creation</li><li>{item.size}</li><li>Dedicated attendant & setup</li><li>Personalised portrait design</li><li>Printed tiles & finished artwork</li>{item.extra && <li>{item.extra}</li>}</ul>
        <a className="button" href="#enquire" onClick={() => onSelect(item.name)}>Check availability <span>↗</span></a>
      </article>)}</div>
      <p className="section-note">Travel, dimensions and additional requirements are confirmed in your individual quote.</p>
    </div>
  </section>;
}

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState("");
  return <>
    <Header page="wedding" />
    <main id="main">
      <section id="weddings" className="wrap hero">
        <div className="hero-copy">
          <p className="eyebrow">Live wedding photo mosaics in Ireland</p>
          <h1>A portrait of you,<br/><em>made by your guests.</em></h1>
          <p className="intro">Your favourite people become part of your favourite picture. A live photo experience for your wedding, and a piece of art to keep for all the years after.</p>
          <p className="hero-price"><a className="price-link" href="#pricing">Hosted weddings from €{weddingPackages[0].price}</a></p>
          <div className="actions"><a className="button" href="#enquire">Check your date <span>↗</span></a><a className="text-link" href="#how-it-works">See how it works <span>↓</span></a></div>
        </div>
        <figure className="hero-figure"><Photo image={images.hero} eager /><figcaption>Example wedding mosaic · One photo at a time.</figcaption></figure>
      </section>
      <div className="benefit-strip"><div className="wrap"><span>Guest participation</span><span>Live printed photo tiles</span><span>A personal piece of art</span></div></div>
      <section className="wrap section reveal-section" id="how-it-works">
        <div className="section-lead centered"><p className="eyebrow">The experience</p><h2>Watch the picture come together.</h2><p>From the smallest moments to the final reveal, every guest has a part to play.</p></div>
        {/* Replace this still-image pair with the real reveal video when available. */}
        <div className="reveal-grid">
          <figure><Photo image={images.detail} /><figcaption>Up close · Each photograph tells a story.</figcaption></figure>
          <figure><Photo image={images.reveal} /><figcaption>From a distance · All those stories become one portrait.</figcaption></figure>
        </div>
        <div className="step-grid">
          <article><span>01</span><h3>Strike a pose.</h3><p>Guests take a photo at the event and capture a moment from your celebration.</p></article>
          <article><span>02</span><h3>Find your place.</h3><p>Each image is printed as a small tile, ready for its place on the board.</p></article>
          <article><span>03</span><h3>Reveal the picture.</h3><p>As guests add their tiles, your chosen portrait comes to life.</p></article>
        </div>
      </section>
      <Packages onSelect={setSelectedPackage} />
      <section className="wrap section story-section" id="about">
        <div className="story-picture"><Photo image={images.reveal} /></div>
        <div><p className="eyebrow">The idea behind Mosaic Studio</p><h2>Art made from the people you love.</h2><p>We're an Irish creative studio bringing people and photographs together. We believe the most meaningful artwork is made from the moments you already share.</p><p>We work with you to choose the right portrait, plan the experience and create a keepsake that's entirely personal to your celebration.</p><a className="text-link" href="#enquire">Let's talk about your wedding ↗</a></div>
      </section>
      <OtherExperiences />
      <FAQ items={questions} />
      <Enquiry type="wedding" selectedPackage={selectedPackage} onPackageChange={setSelectedPackage} />
    </main>
    <Footer />
  </>;
}
