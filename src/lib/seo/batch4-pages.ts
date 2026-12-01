import type { CompactLandingPageData } from "@/components/CompactLandingPage";

const REVIEWED_ISO = "2026-12-01";

/** Cluster 21 (absorbs Cluster 20 UK requirements): UK Digital Passport Photo (/uk/digital-passport-photo) */
export const UK_DIGITAL_PASSPORT_PHOTO_PAGE: CompactLandingPageData = {
  path: "/uk/digital-passport-photo",
  primaryKeyword: "UK passport photo online",
  seoTitle: "UK Passport Photo Online — Digital GOV.UK Maker (600×750)",
  metaDescription:
    "Make a digital UK passport photo online at home. Formatted to HMPO specs (600×750+ px JPEG) for direct GOV.UK upload without a booth code. Free preview.",
  ogTitle: "UK Passport Photo Online — Digital GOV.UK Maker (600×750)",
  ogDescription:
    "Create a compliant digital UK passport photo at home for direct GOV.UK upload—checked against HMPO size, framing, and background rules with a free preview.",
  ogLocale: "en_GB",
  lastReviewedIso: REVIEWED_ISO,
  breadcrumbLabel: "UK Digital Passport Photo",
  toolMode: "icao",
  defaultCountryCode: "GB",
  fallbackCountryCode: "GB",
  toolCtaLabel: "Free UK photo preview",
  navCtaText: "Make UK photo",
  h1: "Make Your UK Passport Photo Online at Home",
  intro:
    "Skip the photo booth and create your UK passport photo online from your phone in about a minute. ID Photo Maker formats any clear portrait to HM Passport Office digital specs (600×750 px minimum JPEG) for direct GOV.UK upload, with a free preview before you decide to download.",
  primaryCtaText: "Free UK photo preview",
  secondaryCtaText: "See HMPO requirements",
  secondaryCtaHref: "#requirements",
  toolHeading: "Create a digital photo for your UK passport",
  toolSummary:
    "United Kingdom (600×750 px) is preselected below. Upload a recent head-and-shoulders photo taken in natural daylight to inspect a free preview.",
  featuresHeading: "What our UK digital passport maker includes",
  features: [
    "Formatted to HMPO digital specs: JPEG at 600×750 px minimum and within the 50 KB–10 MB band.",
    "Checks 29–34 mm chin-to-crown head proportion and clear crown space above your hair.",
    "Cleans up uneven backgrounds to help your photo meet the plain-background rule; harsh face shadows still need a retake.",
    "Unlocks both the clean JPEG for direct GOV.UK upload and a 35×45 mm 6×4″ print sheet after checkout.",
  ],
  howItWorksHeading: "How to get a digital UK passport photo online",
  steps: [
    {
      name: "Take a photo against a light wall",
      text: "Have someone photograph your head and upper shoulders facing natural light—no selfies or filters.",
    },
    {
      name: "Upload to our UK photo tool",
      text: "Add your JPEG, PNG, or WebP portrait above with United Kingdom already selected.",
    },
    {
      name: "Check your free preview",
      text: "Review head height, top margin, and background checks side by side with no signup.",
    },
    {
      name: "Upload directly on GOV.UK",
      text: "Download your watermark-free JPEG and select upload your own photo in the GOV.UK application.",
    },
  ],
  complianceHeading: "Official UK passport photo requirements",
  complianceParagraphs: [
    "HM Passport Office requires digital photos taken within the last month in colour, saved as JPEG between 50 KB and 10 MB, and at least 600 pixels wide by 750 pixels tall (35×45 mm with 29–34 mm head height for paper forms). Stand against a plain cream or light-grey background, keep a plain mouth-closed expression, look straight at the camera, and remove glasses unless medically essential.",
    "ID Photo Maker supplies a compliant digital JPEG for direct GOV.UK upload—not a 9-character booth photo code. HM Passport Office always makes the final approval decision.",
  ],
  sources: [
    { name: "GOV.UK Digital Photos", url: "https://www.gov.uk/photos-for-passports" },
    { name: "GOV.UK Printed Photo Rules", url: "https://www.gov.uk/photos-for-passports/photo-requirements" },
  ],
  whyHeading: "Why use ID Photo Maker for UK applications?",
  whyBody:
    "ID Photo Maker lets you preview as many home retakes as you like for free, skips booth queues, and delivers an instant JPEG plus 6×4″ print sheet after you pay. The optional Expert plan adds a human check and a free remake or refund if an official portal rejects the photo (email us within 30 days; see our refund policy).",
  faqHeading: "UK digital passport photo FAQs",
  faqs: [
    {
      question: "Do I need a passport photo code to apply online on GOV.UK?",
      answer:
        "No. GOV.UK lets you upload a digital JPEG file directly from your device instead of entering a shop booth code. Choose the upload-a-digital-photo option during your application.",
    },
    {
      question: "How recent must my UK passport photo be?",
      answer:
        "HM Passport Office requires your photograph to have been taken within the last month and to show your current appearance.",
    },
    {
      question: "Can I print my UK passport photo for a paper Post Office form?",
      answer:
        "Yes. Every paid download includes our 300 DPI 6×4″ sheet formatted at 35×45 mm so you can print on plain white glossy or matte photographic paper.",
    },
  ],
  finalCtaHeading: "Create your digital UK passport photo now",
  finalCtaBody:
    "Upload a clear portrait above for a free HMPO size and framing check with an instant preview.",
  finalCtaButton: "Make UK photo now",
  relatedLinks: [
    { href: "/uk/passport-photo-checker", label: "UK Passport Checker", description: "Test an existing UK photo against HMPO rules." },
    { href: "/uk/driving-licence-photo", label: "UK Driving Licence Photo", description: "Format DVLA 35×45 mm photocard photos." },
    { href: "/uk/hijab-passport-photo", label: "Hijab Passport Photo UK", description: "Check UK religious headwear rules privately." },
  ],
};

/** Cluster 17 (absorbs Cluster 18 printing keywords): UK Driving Licence Photo (/uk/driving-licence-photo) */
export const UK_DRIVING_LICENCE_PHOTO_PAGE: CompactLandingPageData = {
  path: "/uk/driving-licence-photo",
  primaryKeyword: "driving licence photo UK",
  seoTitle: "Driving Licence Photo UK — DVLA 35×45 mm Maker & Sheet",
  metaDescription:
    "Make a DVLA-compliant UK driving licence or provisional photo online (35×45 mm, 29–34 mm head). Free instant preview plus 6×4″ print sheet for D1 forms.",
  ogTitle: "Driving Licence Photo UK — DVLA 35×45 mm Maker & Sheet",
  ogDescription:
    "Format a 35×45 mm UK driving licence or provisional photocard picture online with free preview and 6×4″ kiosk print sheet for D1 postal forms.",
  ogLocale: "en_GB",
  lastReviewedIso: REVIEWED_ISO,
  breadcrumbLabel: "UK Driving Licence Photo",
  toolMode: "icao",
  defaultCountryCode: "GB",
  fallbackCountryCode: "GB",
  toolCtaLabel: "Free licence photo preview",
  navCtaText: "Make licence photo",
  h1: "Driving Licence Photo UK — DVLA Maker & Print Sheet",
  intro:
    "Applying for a provisional photocard, renewing by post with a D1 form, or updating after a name change? Format your driving licence photo UK online to exact DVLA 35×45 mm specifications with a free preview, then download both a digital copy and a 6×4″ print sheet for affordable kiosk printing.",
  primaryCtaText: "Free licence photo preview",
  secondaryCtaText: "Read DVLA photo rules",
  secondaryCtaHref: "#requirements",
  toolHeading: "Create a DVLA-sized driving licence picture online",
  toolSummary:
    "United Kingdom 35×45 mm (600×750 px) is preselected below. Upload a recent front-facing portrait for an instant check and preview.",
  featuresHeading: "Key UK driving licence photo features",
  features: [
    "Formats exact 35×45 mm dimensions with 29–34 mm chin-to-crown head alignment for DVLA rules.",
    "Cleans uneven backgrounds and shadows so your face outline stands out clearly.",
    "Includes a 300 DPI 6×4″ sheet to print 35×45 mm copies at a local photo kiosk or shop.",
    "Free before-and-after preview, plus an optional Expert plan with human review and a free remake if rejected.",
  ],
  howItWorksHeading: "How to make and print a driving licence photo",
  steps: [
    {
      name: "Take a recent portrait",
      text: "Face the camera in even daylight with a plain mouth-closed expression and no glasses.",
    },
    {
      name: "Upload to the UK tool",
      text: "Add your phone photo above with United Kingdom 35×45 mm proportions preloaded.",
    },
    {
      name: "Check your free preview",
      text: "Verify head height, top clearance, and background quality before paying.",
    },
    {
      name: "Print your 6×4″ photo sheet",
      text: "Download your sheet and print on glossy or matte photo paper at 100% scale for D1 forms.",
    },
  ],
  complianceHeading: "Official DVLA driving licence photo requirements",
  complianceParagraphs: [
    "DVLA follows UK passport standards: printed photos for postal D1 forms must measure 35×45 mm with head height between 29 and 34 mm, taken within the last month against a plain light-grey or cream background, with a closed mouth and no tinted glasses or filters. Print on photographic paper, not standard office paper.",
    "Note that online renewals on GOV.UK often reuse your existing UK passport photo automatically. ID Photo Maker prepares compliant photos and print sheets only; we cannot update DVLA records or mail physical prints.",
  ],
  sources: [
    { name: "GOV.UK Renew Driving Licence", url: "https://www.gov.uk/renew-driving-licence" },
    { name: "GOV.UK Passport & ID Photo Rules", url: "https://www.gov.uk/photos-for-passports/photo-requirements" },
  ],
  whyHeading: "Why use ID Photo Maker for DVLA photos?",
  whyBody:
    "Postal D1 renewals, provisional applications without a UK passport, and name changes all require crisp 35×45 mm prints. Instead of using a booth or waiting for postal print services, preview your photo free at home and print a 6×4″ sheet at a local photo kiosk.",
  faqHeading: "UK driving licence photo FAQs",
  faqs: [
    {
      question: "Do I need a printed photo to renew my UK driving licence?",
      answer:
        "You need a printed 35×45 mm photo for paper D1 postal applications or name changes. If you renew online on GOV.UK with a valid UK passport, DVLA can usually reuse your passport photo.",
    },
    {
      question: "Where can I print my driving licence photo sheet?",
      answer:
        "Save our 300 DPI 6×4″ JPEG and print it as a regular 6×4 photo at a high-street photo kiosk at 100% scale, then trim along the corner marks.",
    },
    {
      question: "Does ID Photo Maker post physical driving licence prints?",
      answer:
        "No. We deliver an instant digital JPEG and a print-ready 6×4″ template so you can print locally the same day without postal delays.",
    },
  ],
  finalCtaHeading: "Format your UK driving licence photo today",
  finalCtaBody:
    "Upload your portrait above for a free DVLA 35×45 mm check, instant preview, and 6×4″ print sheet.",
  finalCtaButton: "Make licence photo",
  relatedLinks: [
    { href: "/uk/digital-passport-photo", label: "UK Digital Passport Photo", description: "Create 600×750 px GOV.UK passport photos." },
    { href: "/uk/passport-photo-checker", label: "UK Passport Checker", description: "Run a free check against HMPO standards." },
    { href: "/passport-photo-template-4x6", label: "4×6 Print Template", description: "Tile cropped ID photos onto a free 4×6″ sheet." },
    { href: "/35x45-photo-maker", label: "35×45 mm Photo Maker", description: "Format standard 35×45 mm ID photos online." },
  ],
};

/** Cluster 16: Hijab Passport Photo (/uk/hijab-passport-photo) */
export const UK_HIJAB_PASSPORT_PHOTO_PAGE: CompactLandingPageData = {
  path: "/uk/hijab-passport-photo",
  primaryKeyword: "hijab passport photo UK",
  seoTitle: "Hijab Passport Photo UK — HMPO Rules & Free Online Check",
  metaDescription:
    "Check your UK passport photo with a hijab online. Follow official HMPO face-visibility and shadow rules (600×750 px / 35×45 mm) with a free instant preview.",
  ogTitle: "Hijab Passport Photo UK — HMPO Rules & Free Online Check",
  ogDescription:
    "Check and format a UK passport photo with a hijab privately at home against official HM Passport Office visibility and shadow rules.",
  ogLocale: "en_GB",
  lastReviewedIso: REVIEWED_ISO,
  breadcrumbLabel: "Hijab Passport Photo UK",
  toolMode: "icao",
  defaultCountryCode: "GB",
  fallbackCountryCode: "GB",
  toolCtaLabel: "Free hijab photo check",
  navCtaText: "Check hijab photo",
  h1: "Hijab Passport Photo UK — HMPO Rules & Online Checker",
  intro:
    "Wearing a hijab in a UK passport photo is fully permitted for religious reasons, yet slight shadows under the chin or fabric covering cheek edges often trigger automated GOV.UK rejections. Check and format your hijab passport photo UK privately at home with exact 600×750 px sizing and a free preview.",
  primaryCtaText: "Free hijab photo check",
  secondaryCtaText: "Read HMPO hijab rules",
  secondaryCtaHref: "#requirements",
  toolHeading: "Check your UK passport photo with a hijab online",
  toolSummary:
    "United Kingdom (600×750 px / 35×45 mm) is preselected below. Upload a front-facing portrait taken in even daylight for a free preview.",
  featuresHeading: "How our UK checker helps hijab wearers",
  features: [
    "Verifies official UK 600×750 px digital size and 35×45 mm (29–34 mm head) proportions.",
    "Cleans up uneven backgrounds while preserving the full natural outline of your hijab.",
    "Private at-home workflow: no booth, no queue, no account needed.",
    "Free side-by-side preview, plus an optional Expert plan with a human check for tricky chin or forehead shadows.",
  ],
  howItWorksHeading: "How to take a compliant UK hijab passport photo",
  steps: [
    {
      name: "Wear a plain, solid-colour hijab",
      text: "Choose a colour that contrasts with a light wall and skip reflective pins.",
    },
    {
      name: "Show your full face edge to edge",
      text: "Keep chin, forehead, both cheeks, and eyebrows fully visible with even front-facing window light.",
    },
    {
      name: "Upload to our UK checker",
      text: "Drop your portrait above to inspect head height, top margin, and background checks free.",
    },
    {
      name: "Download for GOV.UK upload",
      text: "Unlock your clean JPEG for direct online application plus a printable 6×4″ sheet.",
    },
  ],
  complianceHeading: "Official HM Passport Office hijab photo rules",
  complianceParagraphs: [
    "Under GOV.UK HMPO guidelines, head coverings worn daily for religious or medical reasons are allowed, provided your full face from the bottom of your chin to the top of your forehead—and both outer edges of your face—are completely visible without shadows across your face or eyes. Face-covering veils such as a niqab cannot be worn in passport photographs. Use a plain cream or light-grey background, closed mouth, neutral expression, and a photo taken within one month.",
    "ID Photo Maker performs automated technical sizing and framing checks; final approval always rests with HM Passport Office.",
  ],
  sources: [
    { name: "GOV.UK Digital Photos", url: "https://www.gov.uk/photos-for-passports" },
    { name: "GOV.UK Photo Requirements", url: "https://www.gov.uk/photos-for-passports/photo-requirements" },
  ],
  whyHeading: "Why check your hijab photo with ID Photo Maker?",
  whyBody:
    "Public booths make adjusting lighting and hijab framing stressful. Taking your portrait at home lets you check face edges, remove background clutter, preview the result free (photos are processed only for your order and never sold or shared), and choose the Expert plan if you want an extra pair of eyes before submitting.",
  faqHeading: "Hijab passport photo UK FAQs",
  faqs: [
    {
      question: "Do my ears need to be visible in a UK hijab passport photo?",
      answer:
        "No. HMPO does not require your ears to show when wearing a religious hijab, but your entire face from chin to forehead hairline and both cheek edges must remain uncovered.",
    },
    {
      question: "What colour hijab works best for a British passport photo?",
      answer:
        "A plain, solid colour that contrasts with a light cream or light-grey background makes your head outline easy to see. Avoid white or cream, which blend into the wall.",
    },
    {
      question: "Are patterned hijabs or decorative pins allowed?",
      answer:
        "Plain fabrics are the safest choice. Patterns, pins, and brooches can cast shadows or confuse automated checks, so check the GOV.UK photo rules before you choose.",
    },
  ],
  finalCtaHeading: "Check your UK hijab passport photo privately",
  finalCtaBody:
    "Upload your portrait above for a free HMPO size, framing, and background preview.",
  finalCtaButton: "Check hijab photo now",
  relatedLinks: [
    { href: "/uk/passport-photo-checker", label: "UK Passport Checker", description: "Test any UK photo against HMPO rules." },
    { href: "/uk/digital-passport-photo", label: "UK Digital Passport Photo", description: "Create 600×750 px GOV.UK uploads online." },
    { href: "/uk/driving-licence-photo", label: "UK Driving Licence Photo", description: "Format DVLA 35×45 mm photocard photos." },
    { href: "/passport-photo-checker", label: "Passport Photo Checker", description: "Validate biometric photos for 50+ countries." },
  ],
};
