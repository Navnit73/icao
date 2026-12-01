import { renderOgImage } from "@/lib/og-image";
import { UK_DIGITAL_PASSPORT_PHOTO_PAGE } from "@/lib/seo/batch4-pages";

export const alt = UK_DIGITAL_PASSPORT_PHOTO_PAGE.ogTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: UK_DIGITAL_PASSPORT_PHOTO_PAGE.breadcrumbLabel,
    title: UK_DIGITAL_PASSPORT_PHOTO_PAGE.h1,
    detail: "GOV.UK digital upload · 600 × 750 px minimum · free preview",
  });
}
