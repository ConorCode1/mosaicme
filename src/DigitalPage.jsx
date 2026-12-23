import DigitalGallery from "./DigitalGallery.jsx";
import { Header, Footer, FAQ, Enquiry, OtherExperiences, Photo } from "./Studio.jsx";
import { images } from "./studioImages.js";
import { giftPackage } from "./siteConfig.js";
import "./DigitalPage.css";

const questions = [
  ["How many photos do I need?", "There’s no fixed number. Send the collection you have and we’ll recommend a layout. We’ll let you know if more photographs would improve the result."],
  ["What will I receive?", "Up to three separate high-resolution digital mosaics based on your chosen main photos, each in colour and black and white. Printing and framing are separate."],
  ["How do I share my photos?", "After we confirm your order, you can share your photographs via email or an accessible download link. We’ll explain how to identify your main photos."],
  ["How long does it take?", "Usually within 48 hours after we confirm the order and receive your photographs. We'll confirm the deadline by email."],
  ["Can I request changes?", "Unlimited revisions are included. If you're unhappy with the final artwork, email us within 30 days of receiving it for a refund."],
];

export default function DigitalPage() {
  return <>
    <Header page="gift" />
    <main id="main">
      <section className="wrap hero gift-hero">
        <div className="hero-copy"><p className="eyebrow">Personalised digital photo mosaics</p><h1>One favourite photo,<br/><em>made from all the others.</em></h1><p className="intro">Turn a collection of precious memories into a portrait they’ll treasure. A thoughtful gift for engagements, anniversaries, birthdays and just because.</p><p className="hero-price">Up to three digital mosaics from €{giftPackage.price}</p><div className="actions"><a className="button" href="#enquire">Start your mosaic <span>↗</span></a><a className="text-link" href="#gallery">Explore the gallery ↓</a></div><p className="section-note">Digital artwork only. Printing and framing are separate.</p></div>
        <figure className="hero-figure gift-figure"><Photo image={images.gift} eager /><figcaption>Display example · Imagine their story on the wall.</figcaption></figure>
      </section>
      <div className="benefit-strip"><div className="wrap"><span>Personally designed</span><span>Colour & black and white</span><span>Usually ready in 48 hours</span></div></div>
      <section className="section gift-gallery-section"><div className="wrap section-lead"><p className="eyebrow">Look a little closer</p><h2>Every photo has a place.</h2><p>Select any mosaic to open the full-size artwork and zoom in on the memories.</p></div><DigitalGallery /></section>
      <section className="packages-section section"><div className="wrap gift-offer">
        <div><p className="eyebrow">The digital collection</p><h2>Three pictures.<br/>One personal gift.</h2><p>Choose up to three main photos and send us a collection of smaller memories. We'll create a unique mosaic for each.</p></div>
        <article className="package"><h3>{giftPackage.name}</h3><div className="package-price"><span>From</span> €{giftPackage.price}</div><ul><li>Up to three separate mosaic designs</li><li>Colour and black-and-white files</li><li>High-resolution files ready to print</li><li>Preview and unlimited revisions</li><li>30-day money-back promise</li></ul><a href="#enquire" className="button">Start your mosaic ↗</a></article>
      </div></section>
      <section className="wrap section"><div className="section-lead"><p className="eyebrow">How to order</p><h2>From your camera roll to their wall.</h2></div><div className="step-grid"><article><span>01</span><h3>Choose the picture.</h3><p>Pick up to three favourite main photos for your finished mosaics.</p></article><article><span>02</span><h3>Gather your memories.</h3><p>Send your collection after we confirm the order and how to share it.</p></article><article><span>03</span><h3>Make their day.</h3><p>We refine your designs, share a preview and deliver your final digital artwork.</p></article></div></section>
      <FAQ items={questions} /><Enquiry type="gift" /><OtherExperiences page="gift" />
    </main><Footer />
  </>;
}
