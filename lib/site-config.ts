const DEFAULT_SITE_URL = "https://www.sterlingforensic.co.uk";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || DEFAULT_SITE_URL;

export const SITE_NAME = "Sterling Forensic";

export const SITE_TAGLINE =
  "Expert witness · Forensic accounting · Disputes · Valuations";

export const SITE_EMAIL = "cases@sterlingforensic.co.uk";

export const LINKEDIN_URL =
  "https://www.linkedin.com/company/sterling-forensic";

export const DEFAULT_OG_IMAGE = "/brand/og-image.png";

export const COLORS = {
  primary: "#0E3529",
  primaryDark: "#0A2A20",
  accent: "#BB9F5E",
  accentMuted: "#E8DCC0",
  highlight: "#1A3F58",
  highlightHover: "#143654",
  background: "#F9F9F6",
  sectionAlt: "#F5F1EA",
  border: "#D4CFC4",
  heading: "#0E3529",
  body: "#3A3A3A",
} as const;

export const COOKIE_CONSENT_KEY = "sterling_forensic_cookie_consent";
export const COOKIE_CONSENT_VERSION = "1.0";
export const COOKIE_CONSENT_EXPIRY_DAYS = 365;
