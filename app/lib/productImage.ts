// Every product gets a branded retail-box image generated on the fly by
// /api/product-image (Official Keys Hub logo, colors and product name).
// This keeps imagery accurate to each product and copyright-safe (no
// third-party box art).
//
// Bump IMG_VERSION whenever the box design changes so browsers and the CDN
// fetch the new images instead of a cached older version.
const IMG_VERSION = "25";

// Customer-built bundles ("Custom Bundle: A + B + C") share one generic image.
const imageName = (name: string) => (name.startsWith("Custom Bundle") ? "Custom Bundle" : name);

export function getProductImage(name: string): string {
  return `/api/product-image?name=${encodeURIComponent(imageName(name))}&v=${IMG_VERSION}`;
}

// Box only, transparent background, tightly cropped — used by the homepage
// billboard carousel so just the box floats in the animation.
export function getProductBoxImage(name: string): string {
  return `/api/product-image?name=${encodeURIComponent(imageName(name))}&box=1&v=${IMG_VERSION}`;
}

// Cover only, edge to edge with a light brand tint — the front face of the
// homepage's 3D boxes (no shadow or rounded corners to show at the edges).
export function getProductFaceImage(name: string): string {
  return `/api/product-image?name=${encodeURIComponent(imageName(name))}&face=1&v=${IMG_VERSION}`;
}

// Just the product's own icon (no box), for small badges.
export function getProductIcon(name: string): string {
  return `/api/product-image?name=${encodeURIComponent(imageName(name))}&icon=1&v=${IMG_VERSION}`;
}
