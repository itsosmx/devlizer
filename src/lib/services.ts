export type ServiceKey = "web" | "mobile" | "ai";

export interface ServiceLanding {
  key: ServiceKey;
  slug: string;
}

export const serviceLandings: ServiceLanding[] = [
  { key: "web", slug: "web-development" },
  { key: "mobile", slug: "mobile-app-development" },
  { key: "ai", slug: "ai-integration" },
];

export const servicePath = (service: ServiceLanding) => `/services/${service.slug}`;

export function getServicePath(key: ServiceKey) {
  return servicePath(serviceLandings.find((service) => service.key === key)!);
}
