import { renderOgImage } from "@/lib/og-image";
import { UK_DRIVING_LICENCE_PHOTO_PAGE } from "@/lib/seo/batch4-pages";

export const alt = UK_DRIVING_LICENCE_PHOTO_PAGE.ogTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: UK_DRIVING_LICENCE_PHOTO_PAGE.breadcrumbLabel,
    title: UK_DRIVING_LICENCE_PHOTO_PAGE.h1,
    detail: "DVLA rules · 35 × 45 mm · 6×4″ kiosk print sheet included",
  });
}
