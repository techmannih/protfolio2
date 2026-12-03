import type { Arc, Marker } from "cobe";
export const GLOBE_HOME: [number, number] = [28.4, 77.3];
// Marker positions illustrate distributed collaboration, not office locations.
export const globePolaroids = [
  {
    id: "tscircuit",
    location: [37.8, -122.4] as [number, number],
    image: "/tscircuit.svg",
    caption: "tscircuit",
    rotate: -6,
  },
  {
    id: "antiwork",
    location: [40.7, -74] as [number, number],
    image: "/antiwork.svg",
    caption: "Antiwork",
    rotate: 5,
  },
  {
    id: "jsonschema",
    location: [51.5, -0.1] as [number, number],
    image: "/org-jsonschema.svg",
    caption: "JSON Schema",
    rotate: -4,
  },
  {
    id: "eslint",
    location: [-23.5, -46.6] as [number, number],
    image: "/org-eslint.svg",
    caption: "ESLint",
    rotate: 4,
  },
  {
    id: "asyncapi",
    location: [1.3, 103.8] as [number, number],
    image: "/org-asyncapi.svg",
    caption: "AsyncAPI",
    rotate: -5,
  },
];
export const globeImageUrls = globePolaroids.map((p) => p.image);
export const globeMarkers: Marker[] = [
  { id: "home", location: GLOBE_HOME, size: 0.06, color: [0.72, 0.32, 0.18] },
  ...globePolaroids.map((p) => ({
    id: p.id,
    location: p.location,
    size: 0.045,
  })),
];
export const globeArcs: Arc[] = globePolaroids.map((p) => ({
  id: `home-${p.id}`,
  from: GLOBE_HOME,
  to: p.location,
}));
export const GLOBE_INITIAL_PHI = (90 + GLOBE_HOME[1]) * (Math.PI / 180);
export const GLOBE_ARC_COLOR: [number, number, number] = [0.72, 0.32, 0.18];
