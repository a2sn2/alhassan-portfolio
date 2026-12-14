/**
 * Canonical verified byte sizes and deterministic size formatting
 * for all six official Curriculum Vitae PDFs in `public/cv/`.
 *
 * Uses one consistent IEC binary convention (1 MiB = 1,048,576 bytes)
 * rounded to one decimal place without modifying the source PDFs.
 */

export type CvMetadataKey =
  | "en-standard"
  | "en-ats"
  | "de-standard"
  | "de-ats"
  | "ar-standard"
  | "ar-ats";

export interface CanonicalCvAssetMeta {
  key: CvMetadataKey;
  language: "English" | "German" | "Arabic";
  format: "Standard" | "ATS";
  filename: string;
  href: string;
  bytes: number;
  sha256: string;
}

const BYTES_PER_MIB = 1024 * 1024;

/** Formats byte counts using consistent IEC binary MiB precision (`X.Y MiB`). */
export function formatCvPdfSize(bytes: number): string {
  return `${(bytes / BYTES_PER_MIB).toFixed(1)} MiB`;
}

export const CANONICAL_CV_ASSETS: Record<CvMetadataKey, CanonicalCvAssetMeta> = {
  "en-standard": {
    key: "en-standard",
    language: "English",
    format: "Standard",
    filename: "ALHassan_Baligh_ALShami_CV_English_Standard.pdf",
    href: "/cv/ALHassan_Baligh_ALShami_CV_English_Standard.pdf",
    bytes: 8_690_368,
    sha256: "e49a9ce438d04e537f5aef8c478c74d947e6a5a4df7bb360b915f7861b7eb63c",
  },
  "en-ats": {
    key: "en-ats",
    language: "English",
    format: "ATS",
    filename: "ALHassan_Baligh_ALShami_CV_English_ATS.pdf",
    href: "/cv/ALHassan_Baligh_ALShami_CV_English_ATS.pdf",
    bytes: 3_320_365,
    sha256: "ec0b5a2d342c808e2e20f97295decf2c8c4517424d4a8b06fede7685801daf8d",
  },
  "de-standard": {
    key: "de-standard",
    language: "German",
    format: "Standard",
    filename: "ALHassan_Baligh_ALShami_CV_German_Standard.pdf",
    href: "/cv/ALHassan_Baligh_ALShami_CV_German_Standard.pdf",
    bytes: 8_873_416,
    sha256: "7001ecceab794a1fc92b2b2a0abe614f491e2a2ccdb6835dec583a1aa05ce6c3",
  },
  "de-ats": {
    key: "de-ats",
    language: "German",
    format: "ATS",
    filename: "ALHassan_Baligh_ALShami_CV_German_ATS.pdf",
    href: "/cv/ALHassan_Baligh_ALShami_CV_German_ATS.pdf",
    bytes: 3_377_730,
    sha256: "6fd6e4acb1a180c758be67d3ab628b67ffc8dcd1a9039063377a1e6507c2cb94",
  },
  "ar-standard": {
    key: "ar-standard",
    language: "Arabic",
    format: "Standard",
    filename: "ALHassan_Baligh_ALShami_CV_Arabic_Standard.pdf",
    href: "/cv/ALHassan_Baligh_ALShami_CV_Arabic_Standard.pdf",
    bytes: 7_846_418,
    sha256: "7d459d21a3fa738aef0c9f4de42e43b7b5b8b5a807b70c7bd2dfd11174c3da0c",
  },
  "ar-ats": {
    key: "ar-ats",
    language: "Arabic",
    format: "ATS",
    filename: "ALHassan_Baligh_ALShami_CV_Arabic_ATS.pdf",
    href: "/cv/ALHassan_Baligh_ALShami_CV_Arabic_ATS.pdf",
    bytes: 2_568_124,
    sha256: "6abbd4cee5043964413736914ef26295415b98023f52f1a49eb36f5feddcaab3",
  },
};

export function buildCvDocumentEntry(key: CvMetadataKey, label: string) {
  const asset = CANONICAL_CV_ASSETS[key];
  return {
    label,
    language: asset.language,
    format: asset.format,
    href: asset.href,
    filename: asset.filename,
    filesize: formatCvPdfSize(asset.bytes),
  };
}
