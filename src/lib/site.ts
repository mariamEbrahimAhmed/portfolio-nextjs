// Site-wide links and settings. Section lists live next to their section
// (e.g. components/stack/data.ts), not here.
export const siteLinks = {
  cv: "/api/cv", // downloads the CV (served by src/app/api/cv/route.ts)
  email: "mariam.ibrahem.ahmed.ibrahem@gmail.com", // plain address; the Email button copies it
  linkedin: "https://www.linkedin.com/in/mariam-ibrahem-b2954915a/",
  youtube: "https://www.youtube.com/@MariamIbrahemAhmed",
} as const;

// Files we serve as downloads under our own name (see fileDownload in lib/download.ts).
// Link to them with <StickerButton href="/api/..." download>.
// `source` is Google Drive's direct-download URL for the file (same file as https://shorturl.at/471iU).
// To update the CV, upload a new version of that Drive file (keep it shared "anyone with the link").
export const downloads = {
  cv: {
    source: "https://drive.google.com/uc?export=download&id=1ZcC1NBhPfzmfLbPahvxo5mpIo3D6Z33k",
    filename: "Mariam_Ibrahem_Software_Engineer.pdf",
    type: "application/pdf",
  },
} as const;
