import type { StaticImageData } from "next/image";
import expenselizer from "../../public/services/expenselizer.jpg";
import menulizer from "../../public/services/menulizer.jpg";
import muslimBank from "../../public/services/muslim-bank.jpg";
import repyai from "../../public/services/repyai.jpg";
import sett from "../../public/services/sett.jpg";

export type ServiceKey = "web" | "mobile" | "ai";

interface FeaturedProject {
  /** Slug of the project in Hygraph, used to load its name, excerpt and link. */
  slug: string;
  image: StaticImageData;
}

export interface ServiceLanding {
  key: ServiceKey;
  slug: string;
  hero: FeaturedProject;
  also?: FeaturedProject;
}

export const serviceLandings: ServiceLanding[] = [
  {
    key: "web",
    slug: "web-development",
    hero: { slug: "menulizer", image: menulizer },
    also: { slug: "expenselizer", image: expenselizer },
  },
  {
    key: "mobile",
    slug: "mobile-app-development",
    hero: { slug: "sett", image: sett },
    also: { slug: "muslim-bank", image: muslimBank },
  },
  {
    key: "ai",
    slug: "ai-integration",
    hero: { slug: "repyai", image: repyai },
  },
];

export const servicePath = (service: ServiceLanding) => `/services/${service.slug}`;

export function getServicePath(key: ServiceKey) {
  return servicePath(serviceLandings.find((service) => service.key === key)!);
}
