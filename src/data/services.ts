import { images } from "./images";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  narrative: string[];
  image: string;
  accent: string;
  duration: string;
  alignment: "left" | "right";
};

export const services: Service[] = [
  {
    slug: "veneers",
    title: "Porcelain Veneers",
    tagline: "The quiet architecture of a perfect line.",
    description:
      "Hand-layered porcelain that catches light the way natural enamel does — refined, restrained, and unmistakably yours.",
    narrative: [
      "Each veneer is sculpted in our in-house laboratory over two weeks of meticulous calibration. We study your facial geometry, lip line, and the way you speak before a single micron is placed.",
      "The result is not a new smile imposed upon you, but the elevation of the smile you were always meant to have.",
    ],
    image: images.smile,
    accent: "01",
    duration: "2–3 visits",
    alignment: "left",
  },
  {
    slug: "smile-makeover",
    title: "Smile Makeover",
    tagline: "A portrait composed in porcelain and light.",
    description:
      "A comprehensive aesthetic journey — veneers, contouring, whitening, and gum architecture unified into one harmonious vision.",
    narrative: [
      "We begin with digital smile design, projecting your future reflection in cinematic detail before treatment begins.",
      "Every element is choreographed: colour temperature, tooth proportion, negative space. The composition is as considered as a gallery exhibition.",
    ],
    image: images.portrait,
    accent: "02",
    duration: "4–8 weeks",
    alignment: "right",
  },
  {
    slug: "whitening",
    title: "Luminous Whitening",
    tagline: "Radiance without artifice.",
    description:
      "Clinical-grade whitening delivered in an atmosphere of spa-like calm — brightening that respects the integrity of your enamel.",
    narrative: [
      "Our Nordic White protocol uses controlled light activation and enamel-safe formulations calibrated to your natural undertone.",
      "You leave not with a stark, artificial white, but with a luminous clarity that reads as health, vitality, and rest.",
    ],
    image: images.dental,
    accent: "03",
    duration: "90 minutes",
    alignment: "left",
  },
  {
    slug: "invisalign",
    title: "Invisalign Atelier",
    tagline: "Alignment in invisible poetry.",
    description:
      "Discreet clear aligners mapped with 3D precision — straightening that exists only in the result, never in the journey.",
    narrative: [
      "Each aligner is a chapter in a fourteen-month narrative written in millimetres. Check-ins are brief, serene, and progress is visible in our digital timeline.",
      "No brackets. No wires. Only the quiet discipline of transformation witnessed in monthly portraits.",
    ],
    image: images.dentalProcedure,
    accent: "04",
    duration: "12–18 months",
    alignment: "right",
  },
  {
    slug: "implants",
    title: "Titanium Implants",
    tagline: "Foundation as enduring as intention.",
    description:
      "Swiss-engineered titanium roots fused with ceramic crowns — restoring structure with the permanence of sculpture.",
    narrative: [
      "Guided by 3D cone-beam imaging, implant placement is planned to the fraction of a degree before the day of surgery.",
      "Recovery is supported by our aftercare atelier — soft foods, healing rituals, and follow-up that honours the body's quiet rebuilding.",
    ],
    image: images.clinical,
    accent: "05",
    duration: "3–6 months",
    alignment: "left",
  },
];
