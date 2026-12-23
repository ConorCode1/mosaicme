export const EMAIL = "mosaicmeevents@gmail.com";
export const INSTAGRAM_URL = ""; // Add the studio's profile URL when ready.

// Confirm package prices and inclusions against production costs before publishing.
export const weddingPackages = [
  { name: "Essential", price: 495, duration: "2 hours", size: "Standard mosaic" },
  { name: "Signature", price: 695, duration: "3 hours", size: "Larger mosaic", extra: "Matching digital artwork" },
  { name: "Premium", price: 895, duration: "4 hours", size: "Extra-large mosaic", extra: "Matching digital artwork & personalised signage" },
];

export const giftPackage = { price: 29, name: "Digital mosaic collection" };

export function emailLink(subject, lines) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
}
