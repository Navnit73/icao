import CompactLandingPage, { buildCompactMetadata } from "@/components/CompactLandingPage";
import { UK_HIJAB_PASSPORT_PHOTO_PAGE } from "@/lib/seo/batch4-pages";

export const metadata = buildCompactMetadata(UK_HIJAB_PASSPORT_PHOTO_PAGE);

export default function UkHijabPassportPhotoPage() {
  return <CompactLandingPage data={UK_HIJAB_PASSPORT_PHOTO_PAGE} />;
}
