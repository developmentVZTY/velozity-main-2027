import navData from "@/content/nav.json";
import footerData from "@/content/footer.json";

export type NavLink = { href: string; title: string; text: string };
export type NavGroup = { label: string; href?: undefined; intro: string; all: string; links: NavLink[] };
export type NavItem = NavGroup | { label: string; href: string };
export type FooterGroup = { title: string; links: { href: string; title: string }[] };

export const SITE_URL = "https://www.velozityglobal.com";
export const nav = navData as NavItem[];
export const footerGroups = footerData as FooterGroup[];

export const contact = {
  email: "contact@velozityglobal.com",
  phone: "+91 80720 64524",
  phoneHref: "tel:+918072064524",
  whatsapp: "https://wa.me/918072064524?text=Hi%20Velozity%2C%20I%27d%20like%20to%20discuss%20a%20project.",
};

export const offices = [
  { country: "India", city: "Chennai", flag: "🇮🇳", tz: "Asia/Kolkata", address: "No.43, Padmanaba Nagar, Choolaimedu, Chennai 600094, India" },
  { country: "United Arab Emirates", city: "Dubai", flag: "🇦🇪", tz: "Asia/Dubai", address: "1205, Park Place Tower, Sheikh Zayed Road, Dubai, UAE" },
  { country: "United Kingdom", city: null, flag: "🇬🇧", tz: "Europe/London", address: null },
  { country: "United States", city: null, flag: "🇺🇸", tz: null, address: null },
];

// Profiles already declared in the site's Organization structured data.
export const social = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/velozityglobal/" },
  { label: "Instagram", href: "https://www.instagram.com/velozityglobalsolutions/" },
  { label: "Clutch", href: "https://clutch.co/profile/velozity-global-solutions-india" },
  { label: "Trustpilot", href: "https://www.trustpilot.com/review/velozityglobal.com" },
  { label: "Crunchbase", href: "https://www.crunchbase.com/organization/velozity-global-solutions" },
];

// Public client-side key already used by every form on the live site.
export const WEB3FORMS_KEY = "626ec0e5-5fce-4f65-b2f0-27c77f22e935";
export const GA_ID = "G-ZBQ5VLMSTE";
export const CLARITY_ID = "zjuomo2qnn";
