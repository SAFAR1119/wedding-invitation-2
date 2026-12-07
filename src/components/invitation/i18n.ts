import type { Lang } from "@/data/wedding";

const strings = {
  // ---- opening / hero ----
  specially: { bn: "আপনাকে বিশেষভাবে আমন্ত্রিত", en: "Specially invited" },
  bismillah: { bn: "বিসমিল্লাহির রাহমানির রাহিম", en: "Bismillahir Rahmanir Rahim" },
  grace: { bn: "মহান আল্লাহর অশেষ রহমতে", en: "By the infinite grace of Allah" },
  biyeTitle: { bn: "শুভ বিবাহ", en: "The Wedding" },
  tapCouple: { bn: "বর-কনেকে ছুঁয়ে দিন, ফুল ঝরবে", en: "Tap the bride & groom for a shower of flowers" },
  openInvite: { bn: "দাওয়াতপত্র খুলুন", en: "Open the invitation" },
  bride: { bn: "কনে", en: "Bride" },
  groom: { bn: "বর", en: "Groom" },
  brideSays: { bn: "আসবেন কিন্তু!", en: "Do come!" },
  groomSays: { bn: "দাওয়াত রইল!", en: "You're invited!" },
  scroll: { bn: "নিচে স্ক্রল করুন", en: "Scroll down" },

  // ---- invitation card ----
  inviteEyebrow: { bn: "দাওয়াতনামা", en: "The Invitation" },
  with: { bn: "এর সাথে", en: "with" },
  from: { bn: "নিবেদক", en: "With best compliments" },

  // ---- calendar ----
  calEyebrow: { bn: "শুভ দিনক্ষণ", en: "The Blessed Days" },
  calTitle: { bn: "ক্যালেন্ডারের পাতা উল্টান", en: "Turn the calendar page" },
  calNext: { bn: "পরের পাতা", en: "Next page" },
  calPrev: { bn: "আগের পাতা", en: "Previous page" },

  // ---- sweets / functions ----
  sweetEyebrow: { bn: "অনুষ্ঠানসূচি", en: "The Functions" },
  sweetTitle: { bn: "একটা মিষ্টি বেছে নিন", en: "Pick a sweet to see each function" },
  sweetSub: {
    bn: "প্রতিটি মিষ্টির ভেতরে লুকিয়ে আছে একটি অনুষ্ঠান",
    en: "Every mishti hides one of our celebrations",
  },
  sweet_roshogolla: { bn: "রসগোল্লা", en: "Roshogolla" },
  sweet_sandesh: { bn: "সন্দেশ", en: "Sandesh" },
  sweet_chomchom: { bn: "চমচম", en: "Chomchom" },
  sweet_doi: { bn: "মিষ্টি দই", en: "Mishti Doi" },
  scene_mehendi: {
    bn: "মেহেদির রঙে রাঙা হাত, গান আর হাসিতে ভরা এক সন্ধ্যা।",
    en: "Hands painted in henna, and an evening full of songs and laughter.",
  },
  scene_holud: {
    bn: "গাঁদা ফুল আর হলুদের ছোঁয়ায় দোয়া ও ভালোবাসায় শুভ সূচনা।",
    en: "Marigolds and a touch of turmeric — a blessed beginning, wrapped in duas.",
  },
  scene_wedding: {
    bn: "আল্লাহর নামে কবুল বলার শুভক্ষণ — নবদম্পতির জন্য দোয়া করবেন।",
    en: "The moment of Qabul, in the name of Allah — please keep the couple in your duas.",
  },
  scene_walima: {
    bn: "সুন্নাহ মেনে ওয়ালিমার প্রীতিভোজে আপনাকে সাদর নিমন্ত্রণ।",
    en: "Following the Sunnah, join us for the Walima feast.",
  },
  date: { bn: "তারিখ", en: "Date" },
  time: { bn: "সময়", en: "Time" },
  until: { bn: "পর্যন্ত", en: "Until" },
  fromTime: { bn: "থেকে", en: "From" },
  startsAt: { bn: "শুরু", en: "Starts" },
  venue: { bn: "স্থান", en: "Venue" },
  landmark: { bn: "চেনার উপায়", en: "Landmark" },
  parking: { bn: "পার্কিং", en: "Parking" },
  dress: { bn: "পোশাক", en: "Dress code" },
  map: { bn: "ম্যাপ", en: "Map" },
  directions: { bn: "দিকনির্দেশ", en: "Directions" },
  gcal: { bn: "গুগল ক্যালেন্ডার", en: "Google Calendar" },
  ics: { bn: "ক্যালেন্ডার ফাইল", en: "Calendar file" },

  // ---- rickshaw / travel ----
  rideEyebrow: { bn: "যাতায়াত", en: "Getting There" },
  rideTitle: { bn: "রিকশার বেল বাজান", en: "Ring the rickshaw bell" },
  rideSub: { bn: "প্রতিবার বেল বাজালে পাবেন একটি পথের টিপস", en: "Every ring brings a travel tip" },
  rideTap: { bn: "রিকশায় ট্যাপ করুন", en: "Tap the rickshaw" },
  kring: { bn: "ক্রিং ক্রিং!", en: "Kring kring!" },
  palki: { bn: "পালকি চলে, হুন হুনা!", en: "Here comes the palki!" },
  palkiLabel: { bn: "বেহারারা পালকি বয়ে নিয়ে যাচ্ছে", en: "Bearers carrying a bridal palki" },
  tipFirst: {
    bn: "বেল বাজান — যাতায়াতের তথ্য এখানে দেখা যাবে।",
    en: "Ring the bell — travel tips will show up here.",
  },
  tipRide: {
    bn: "পাঠাও বা উবার ডাকতে উপরের মিষ্টি থেকে অনুষ্ঠান বেছে বোতামে চাপ দিন।",
    en: "To book Pathao or Uber, pick a function from the sweets above and tap its button.",
  },
  tipEarly: {
    bn: "অনুগ্রহ করে নির্ধারিত সময়ের একটু আগে চলে আসবেন।",
    en: "Please try to arrive a little before the start time.",
  },
  tipShawl: {
    bn: "ডিসেম্বরের সন্ধ্যায় শীত পড়ে — একটা শাল সাথে রাখবেন।",
    en: "December evenings get chilly — bring a shawl along.",
  },

  // ---- RSVP ----
  rsvpEyebrow: { bn: "উত্তর দিন", en: "RSVP" },
  rsvpTitle: { bn: "পানপাতা দুলিয়ে উত্তর দিন", en: "Swing the paan leaf to reply" },
  rsvpSub: {
    bn: "আপনার আসার খবর জানালে আয়োজনে অনেক সুবিধা হয়।",
    en: "Let the families know you will be there with your duas.",
  },
  yes: { bn: "আসছি", en: "Joyfully accept" },
  no: { bn: "আসতে পারছি না", en: "Regretfully decline" },
  thanksYes: { bn: "ধন্যবাদ! আপনার অপেক্ষায় থাকলাম।", en: "Thank you! We can't wait to see you." },
  thanksNo: { bn: "জানানোর জন্য ধন্যবাদ, আপনাকে মিস করব।", en: "Thanks for letting us know — we'll miss you." },
  rsvpError: { bn: "উত্তরটি সংরক্ষণ করা যায়নি, আবার চেষ্টা করুন।", en: "Couldn't save your reply. Please try again." },
  deadline: { bn: "উত্তর দেওয়ার শেষ তারিখ", en: "Kindly reply by" },

  // ---- closing ----
  countdown: { bn: "শুভক্ষণ আর মাত্র", en: "Counting down to the big day" },
  days: { bn: "দিন", en: "Days" },
  hours: { bn: "ঘণ্টা", en: "Hours" },
  minutes: { bn: "মিনিট", en: "Minutes" },
  seconds: { bn: "সেকেন্ড", en: "Seconds" },
  started: { bn: "শুভক্ষণ এসে গেছে!", en: "The day is here!" },
  remind: { bn: "পরে জানাব — মনে করিয়ে দিন", en: "Decide later — remind me" },
  remindWhen: { bn: "কবে মনে করাব?", en: "When should we remind you?" },
  remindSave: { bn: "রিমাইন্ডার সেভ করুন", en: "Save reminder" },
  remindTitle: { bn: "দাওয়াতের উত্তর দিন", en: "Reply to the wedding invitation" },
  contact: { bn: "যোগাযোগ করুন", en: "Get in touch" },
  groomSide: { bn: "বরপক্ষ", en: "Groom's side" },
  brideSide: { bn: "কনেপক্ষ", en: "Bride's side" },
  closing: { bn: "আপনার উপস্থিতিই আমাদের আনন্দ", en: "Your presence is our joy" },
  musicOn: { bn: "গান চালু করুন", en: "Play music" },
  musicOff: { bn: "গান বন্ধ করুন", en: "Mute music" },
} as const;

export type StringKey = keyof typeof strings;

export function makeT(lang: Lang) {
  return (key: StringKey) => strings[key][lang];
}

export type T = ReturnType<typeof makeT>;
