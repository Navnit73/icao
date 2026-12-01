import { renderOgImage } from "@/lib/og-image";
import { UK_HIJAB_PASSPORT_PHOTO_PAGE } from "@/lib/seo/batch4-pages";

export const alt = UK_HIJAB_PASSPORT_PHOTO_PAGE.ogTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: UK_HIJAB_PASSPORT_PHOTO_PAGE.breadcrumbLabel,
    title: UK_HIJAB_PASSPORT_PHOTO_PAGE.h1,
    detail: "HMPO religious headwear rules · 600 × 750 px · private check",
  });
}
