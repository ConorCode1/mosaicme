export const EMAIL = "mosaicmeevents@gmail.com";
export const INSTAGRAM_URL = ""; // Add the studio's profile URL when ready.

// Update the wedding price here whenever the offer changes.
export const weddingExperience = {
  price: 295,
  duration: "2 hours",
  name: "Live wedding mosaic",
};

export const giftPackage = { price: 29, name: "Digital mosaic collection" };

export function emailLink(subject, lines) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}
