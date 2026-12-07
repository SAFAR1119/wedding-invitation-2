// =====================================================================
//  WEDDING DATA — edit everything about this client here.
//  Fields marked "TODO" are empty/placeholder: fill them in and they
//  will appear on the invitation automatically (empty = hidden).
// =====================================================================

export const EVENT_YEAR = 2026;

export type Lang = "bn" | "en";
export type Bilingual = { bn: string; en: string };

export interface WeddingEvent {
  id: string;
  /** Which part of the invitation the event is shown in. */
  section: "holud" | "biye";

  // --- Used by the admin dashboard (keep) ---
  title: string;
  bengaliTitle: string;
  date: string;
  dateISO: string;
  time: string;
  venue: string;
  address: string;
  theme: string;

  // --- Used by the guest invitation ---
  startAt: string;
  endAt: string;
  venueText: Bilingual;
  addressText: Bilingual;
  /** Landmark to help guests find the venue. */
  landmark: Bilingual;
  parking: Bilingual;
  dress: Bilingual;
  /** English address that Google Maps / Uber can search for. */
  mapQuery: string;
}

export const wedding = {
  couple: {
    bride: "Mahbuba Firoz",
    groom: "Mohammed Shah Jahan",

    brideParents: ["MD Firoz Ahamed", "Saheda Ahamed"],
    groomParents: ["Gultaz Begum", "Late Nurul Islam"],

    /** Short names used in big titles. */
    short: {
      bride: { bn: "মাহবুবা", en: "Mahbuba" },
      groom: { bn: "শাহ জাহান", en: "Shah Jahan" },
    },

    /** Monogram on the envelope seal. */
    monogram: { bn: "শ ♥ ম", en: "S ♥ M" },

    brideFull: { bn: "মাহবুবা ফিরোজ", en: "Mahbuba Firoz" },
    groomFull: { bn: "মোহাম্মদ শাহ জাহান", en: "Mohammed Shah Jahan" },

    brideParentsLine: {
      bn: "জনাব মোঃ ফিরোজ আহমেদ ও জনাবা সাহেদা আহমেদ-এর কন্যা",
      en: "Daughter of Mr. MD Firoz Ahamed & Mrs. Saheda Ahamed",
    },
    groomParentsLine: {
      bn: "জনাবা গুলতাজ বেগম ও মরহুম নুরুল ইসলাম-এর পুত্র",
      en: "Son of Mrs. Gultaz Begum & Late Nurul Islam",
    },

    // TODO: home addresses (optional — leave empty to hide)
    brideAddress: { bn: "", en: "" },
    groomAddress: { bn: "", en: "" },
  },

  /** Photos — replace the files in /public/placeholders with real ones
   *  (square, face cut-outs work best for the heads). */
  photos: {
    groomHead: "/placeholders/groom-head.svg",
    brideHead: "/placeholders/bride-head.svg",
    couple: "/placeholders/couple-portrait.svg",
  },

  /** Who is sending the invitation. Controls the order on the card. */
  host: {
    side: "groom" as "bride" | "groom",
    line: {
      bn: "আমাদের পুত্রের শুভ বিবাহ অনুষ্ঠানে আপনাকে সপরিবারে উপস্থিত থেকে নবদম্পতিকে দোয়া ও আশীর্বাদ করার জন্য বিনীত অনুরোধ জানাচ্ছি।",
      en: "We humbly request the pleasure of your company, along with your family, at the wedding of our son, to bless the newlyweds.",
    },
    from: {
      bn: "জনাবা গুলতাজ বেগম এবং পরিবারবর্গের পক্ষ থেকে আন্তরিক শুভেচ্ছা ও সশ্রদ্ধ আমন্ত্রণ",
      en: "With warm regards and a respectful invitation from Mrs. Gultaz Begum and family",
    },
  },

  timezone: "Asia/Dhaka",

  /** Last day to reply (YYYY-MM-DD). */
  rsvpDeadline: `${EVENT_YEAR}-12-10`,

  /** WhatsApp numbers with country code, digits only, e.g. "8801XXXXXXXXX".
   *  TODO: fill in — empty numbers are hidden. */
  contacts: {
    groomSide: "",
    brideSide: "",
    message: {
      bn: "আসসালামু আলাইকুম, দাওয়াতের ব্যাপারে জানতে চাই।",
      en: "Assalamu Alaikum, I have a question about the invitation.",
    },
  },

  /**
   * Background songs. Add your own mp3 files at these paths in /public:
   * the Holud song plays first and crossfades into the Biye song as the
   * guest scrolls. Missing files fall back to the built-in calm tune.
   */
  music: {
    holud: "/music/holud.mp3",
    biye: "/music/biye.mp3",
  },

  invitation: {
    title: "Wedding Invitation",
    subtitle: "Together with their families",
    greeting: "আপনাকে বিশেষভাবে আমন্ত্রিত",
    message:
      "With joyful hearts, we invite you to celebrate our new beginning.",
  },

  events: [
    {
      id: "holud",
      section: "holud",
      title: "Holud Night",
      bengaliTitle: "গায়ে হলুদ",
      date: `16 December ${EVENT_YEAR}`,
      dateISO: `${EVENT_YEAR}-12-16`,
      startAt: `${EVENT_YEAR}-12-16T20:00:00+06:00`,
      endAt: `${EVENT_YEAR}-12-16T23:00:00+06:00`,
      time: "8:00 PM – 11:00 PM",
      venue: "Wind of Change Restaurant",
      address:
        "Bayezid Bostami Road, Yakub Trade Center (Lift 8), near Badsha Mia Petrol Pump, 2 No. Gate, Chittagong",
      theme: "holud",
      venueText: { bn: "উইন্ড অব চেঞ্জ রেস্টুরেন্ট", en: "Wind of Change Restaurant" },
      addressText: {
        bn: "ইয়াকুব ট্রেড সেন্টার (লিফট ৮), বায়েজিদ বোস্তামী রোড, ২ নং গেট, চট্টগ্রাম",
        en: "Yakub Trade Center (Lift 8), Bayezid Bostami Road, 2 No. Gate, Chattogram",
      },
      landmark: {
        bn: "বাদশা মিয়া পেট্রোল পাম্পের পাশে",
        en: "Next to Badsha Mia Petrol Pump",
      },
      parking: { bn: "", en: "" }, // TODO
      dress: { bn: "হলুদ / সবুজ", en: "Yellow / Green" }, // TODO: confirm
      mapQuery: "Yakub Trade Center, Bayezid Bostami Road, Chattogram",
    },
    {
      id: "wedding",
      section: "biye",
      title: "Wedding Day",
      bengaliTitle: "শুভ বিবাহ",
      date: `18 December ${EVENT_YEAR}`,
      dateISO: `${EVENT_YEAR}-12-18`,
      startAt: `${EVENT_YEAR}-12-18T12:00:00+06:00`,
      endAt: `${EVENT_YEAR}-12-18T16:00:00+06:00`,
      time: "12:00 PM – 4:00 PM",
      venue: "Bangladesh Convention Hall",
      address: "Moulavi Pukur Par, Arakan Road, Chandgaon, Chattogram",
      theme: "wedding",
      venueText: { bn: "বাংলাদেশ কনভেনশন হল", en: "Bangladesh Convention Hall" },
      addressText: {
        bn: "মৌলভী পুকুর পাড়, আরাকান রোড, চান্দগাঁও, চট্টগ্রাম",
        en: "Moulavi Pukur Par, Arakan Road, Chandgaon, Chattogram",
      },
      landmark: { bn: "আরাকান রোড", en: "Arakan Road" },
      parking: { bn: "", en: "" }, // TODO
      dress: { bn: "উৎসবের পোশাক", en: "Festive attire" },
      mapQuery: "Bangladesh Convention Hall, Arakan Road, Chandgaon, Chattogram",
    },
    {
      id: "walima",
      section: "biye",
      title: "Walima",
      bengaliTitle: "ওয়ালিমা",
      date: `19 December ${EVENT_YEAR}`,
      dateISO: `${EVENT_YEAR}-12-19`,
      startAt: `${EVENT_YEAR}-12-19T20:00:00+06:00`,
      endAt: `${EVENT_YEAR}-12-19T23:00:00+06:00`,
      time: "8:00 PM – 11:00 PM",
      venue: "Coco Valley Eco Resort",
      address:
        "Himchori, Pechardip, Cox's Bazar Marine Drive Road, Cox's Bazar",
      theme: "walima",
      venueText: { bn: "কোকো ভ্যালি ইকো রিসোর্ট", en: "Coco Valley Eco Resort" },
      addressText: {
        bn: "হিমছড়ি, পেচারদ্বীপ, মেরিন ড্রাইভ রোড, কক্সবাজার",
        en: "Himchori, Pechardip, Marine Drive Road, Cox's Bazar",
      },
      landmark: { bn: "", en: "" }, // TODO
      parking: { bn: "", en: "" }, // TODO
      dress: { bn: "", en: "" }, // TODO
      mapQuery: "Coco Valley Eco Resort, Himchori, Cox's Bazar",
    },
  ] satisfies WeddingEvent[] as WeddingEvent[],
};
