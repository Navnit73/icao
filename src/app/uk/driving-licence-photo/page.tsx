import CompactLandingPage, { buildCompactMetadata } from "@/components/CompactLandingPage";
import { UK_DRIVING_LICENCE_PHOTO_PAGE } from "@/lib/seo/batch4-pages";

export const metadata = buildCompactMetadata(UK_DRIVING_LICENCE_PHOTO_PAGE);

export default function UkDrivingLicencePhotoPage() {
  return <CompactLandingPage data={UK_DRIVING_LICENCE_PHOTO_PAGE} />;
}
