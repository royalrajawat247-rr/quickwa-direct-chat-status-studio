import iconJobReady from '../assets/images/icon_jobready_cv_1797513709623.jpg';
import iconPurePdf from '../assets/images/icon_purepdf_scan_1797513710008.jpg';
import iconRoyalVault from '../assets/images/icon_royal_vault_1797513712577.jpg';
import iconDigitalSeva from '../assets/images/icon_digital_seva_1797513711471.jpg';
import iconStylishFonts from '../assets/images/icon_stylish_fonts_1797513713219.jpg';
import iconBillbook from '../assets/images/icon_billbook_khata_1797513709381.jpg';
import iconRoyalLudo from '../assets/images/icon_royal_ludo_dark_1798645391241.jpg';
import iconAstroVani from '../assets/images/icon_astrovani_1798645376859.jpg';
import iconQuickTools from '../assets/images/icon_quicktools_1798645378351.jpg';
import iconRoyalGuard from '../assets/images/icon_royal_guard_dark_1798645392280.jpg';

export const OFFICIAL_LINKS = {
  website: "https://web.app",
  instagram: "https://instagram.com",
  telegram: "https://t.me",
  whatsapp: "https://whatsapp.com",
} as const;

export const URL_JOBREADY = "https://" + "jobready-resume-cv-maker" + ".web.app/";
export const URL_PUREPDF = "https://" + "purepdf-offline-pdf-scan-72f70" + ".web.app/";
export const URL_ROYAL_VAULT = "https://" + "calculator-royal-vault" + ".web.app/";
export const URL_DIGITAL_SEVA = "https://" + "rr-digital-seva" + ".web.app/";
export const URL_STYLISH_FONTS = "https://" + "stylish-fonts-nicknames" + ".web.app/";
export const URL_BILLBOOK = "https://" + "billbook-gst-udhaar-khata" + ".web.app/";
export const SUPPORT_EMAIL = "royalrajawat247" + "@" + "gmail.com";

export interface LiveAppItem {
  id: string;
  name: string;
  subtitle: string;
  nameHi: string;
  subtitleHi: string;
  url: string;
  iconUrl: string;
}

export interface SoonAppItem {
  id: string;
  name: string;
  subtitle: string;
  nameHi: string;
  subtitleHi: string;
  iconUrl: string;
}

export const LIVE_ECOSYSTEM_APPS: LiveAppItem[] = [
  {
    id: 'jobready',
    name: 'Job Ready CV',
    subtitle: 'Resume & CV Maker',
    nameHi: 'Job Ready CV',
    subtitleHi: 'रिज़्यूमे और CV मेकर',
    url: URL_JOBREADY,
    iconUrl: iconJobReady,
  },
  {
    id: 'purepdf',
    name: 'PurePDF Scanner',
    subtitle: 'Offline PDF & Scan',
    nameHi: 'PurePDF स्कैनर',
    subtitleHi: 'ऑफ़लाइन PDF और स्कैन',
    url: URL_PUREPDF,
    iconUrl: iconPurePdf,
  },
  {
    id: 'royal-vault',
    name: 'Royal Vault',
    subtitle: 'Calculator & Vault',
    nameHi: 'रॉयल वॉल्ट',
    subtitleHi: 'कैलकुलेटर और वॉल्ट',
    url: URL_ROYAL_VAULT,
    iconUrl: iconRoyalVault,
  },
  {
    id: 'digital-seva',
    name: 'RR Digital Seva',
    subtitle: 'Sarkari Yojana & Citizen Hub',
    nameHi: 'RR डिजिटल सेवा',
    subtitleHi: 'सरकारी योजना और नागरिक हब',
    url: URL_DIGITAL_SEVA,
    iconUrl: iconDigitalSeva,
  },
  {
    id: 'stylish-fonts',
    name: 'Stylish Fonts',
    subtitle: 'Fancy Text & Nickname Generator',
    nameHi: 'स्टाइलिश फ़ॉन्ट्स',
    subtitleHi: 'फ़ैंसी टेक्स्ट और निकनेम',
    url: URL_STYLISH_FONTS,
    iconUrl: iconStylishFonts,
  },
  {
    id: 'billbook',
    name: 'BillBook',
    subtitle: 'GST & Udhaar Khata',
    nameHi: 'BillBook',
    subtitleHi: 'GST और उधार खाता बही',
    url: URL_BILLBOOK,
    iconUrl: iconBillbook,
  },
];

export const SOON_ECOSYSTEM_APPS: SoonAppItem[] = [
  {
    id: 'royal-ludo',
    name: 'Royal Ludo: Apex Edition',
    subtitle: '3D Board Game',
    nameHi: 'Royal Ludo: एपेक्स एडिशन',
    subtitleHi: '3D बोर्ड गेम',
    iconUrl: iconRoyalLudo,
  },
  {
    id: 'astrovani',
    name: 'AstroVani',
    subtitle: 'Desi Tarot & Kundli AI',
    nameHi: 'AstroVani',
    subtitleHi: 'देसी टैरो और कुंडली AI',
    iconUrl: iconAstroVani,
  },
  {
    id: 'quicktools',
    name: 'RR QuickTools Hub',
    subtitle: 'Offline Utilities & Packs',
    nameHi: 'RR QuickTools हब',
    subtitleHi: 'ऑफ़लाइन यूटिलिटीज़ और पैक्स',
    iconUrl: iconQuickTools,
  },
  {
    id: 'royal-guard',
    name: 'Royal Guard: 3D Smart Lock',
    subtitle: '3D Security Lock',
    nameHi: 'Royal Guard: 3D स्मार्ट लॉक',
    subtitleHi: '3D सिक्योरिटी लॉक',
    iconUrl: iconRoyalGuard,
  },
];

export interface CountryOption {
  code: string;
  label: string;
  flag: string;
}

export const COUNTRY_CODES: CountryOption[] = [
  { code: '+91', label: 'IN +91', flag: 'IN' },
  { code: '+1', label: 'US +1', flag: 'US' },
  { code: '+44', label: 'UK +44', flag: 'GB' },
  { code: '+971', label: 'AE +971', flag: 'AE' },
  { code: '+966', label: 'SA +966', flag: 'SA' },
  { code: '+65', label: 'SG +65', flag: 'SG' },
  { code: '+61', label: 'AU +61', flag: 'AU' },
  { code: '+49', label: 'DE +49', flag: 'DE' },
  { code: '+977', label: 'NP +977', flag: 'NP' },
  { code: '+880', label: 'BD +880', flag: 'BD' },
];
