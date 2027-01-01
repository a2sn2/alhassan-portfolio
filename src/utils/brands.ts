import type { BrandId } from "@/content/brands";

export const toolkitBrandIds: BrandId[] = [
  "dotnet", "flutter", "python", "pytorch", "opencv", "tensorflow",
  "arduino", "raspberrypi", "matlab", "oracle", "mikrotik",
];

export function experienceBrandIds(id: string): BrandId[] {
  if (id.startsWith("ahd-financial-")) return ["ahd", "jaib"];
  const organizations: Record<string, BrandId> = {
    "asaas-ai-qa": "asaas",
    "water-sanitation-corp": "water",
    "al-rahma-foundation": "rahma",
    "glory-civilization-schools": "schools",
  };
  return organizations[id] ? [organizations[id]] : [];
}

export function credentialBrandIds(id: string): BrandId[] {
  if (id.startsWith("cert-su-")) return ["sanaa"];
  if (id.startsWith("cert-yeb-")) return ["elite"];
  if (id.startsWith("cert-nh-")) {
    if (id.includes("aplus")) return ["newhorizons", "comptia"];
    if (id.includes("mikrotik")) return ["newhorizons", "mikrotik"];
    return ["newhorizons"];
  }
  if (id.startsWith("cert-alhamdi-") || id === "cert-sphere-2023") return ["alhamdi"];
  const issuers: Record<string, BrandId> = {
    "cert-cyberai-2026": "cyber",
    "cert-yemen-intern-2025": "intern",
    "cert-ai-approach-2025": "aiapproach",
    "cert-phone-maint-2019": "stc",
  };
  return issuers[id] ? [issuers[id]] : [];
}

export function membershipBrandId(id: string): BrandId | undefined {
  const organizations: Record<string, BrandId> = {
    "membership-cyberai": "cyber",
    "membership-spe": "spe",
    "membership-alhamdi": "alhamdi",
    "membership-al-hamdi": "alhamdi",
    "membership-nastatee": "nastatee",
    "membership-yeb": "elite",
    "membership-yemen-elite": "elite",
  };
  return organizations[id];
}

/** Match only technologies actually present in the supplied content. */
export function technologyBrandIds(technologies: string[]): BrandId[] {
  const text = technologies.join(" ");
  const patterns: Array<[BrandId, RegExp]> = [
    ["dotnet", /\.net|\bC#/i],
    ["flutter", /flutter|\bdart\b/i],
    ["python", /python/i],
    ["pytorch", /pytorch/i],
    ["opencv", /opencv/i],
    ["tensorflow", /tensorflow/i],
    ["arduino", /arduino/i],
    ["raspberrypi", /raspberry\s*pi/i],
    ["matlab", /matlab/i],
    ["oracle", /oracle/i],
    ["mikrotik", /mikrotik/i],
  ];
  return patterns.filter(([, pattern]) => pattern.test(text)).map(([id]) => id);
}
