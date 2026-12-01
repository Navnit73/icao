import CompactLandingPage, { buildCompactMetadata } from "@/components/CompactLandingPage";
import { UK_DIGITAL_PASSPORT_PHOTO_PAGE } from "@/lib/seo/batch4-pages";

export const metadata = buildCompactMetadata(UK_DIGITAL_PASSPORT_PHOTO_PAGE);

export default function UkDigitalPassportPhotoPage() {
  return <CompactLandingPage data={UK_DIGITAL_PASSPORT_PHOTO_PAGE} />;
}
