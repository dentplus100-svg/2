/* ============================================================
   RABEA DENTAL — Product Data
   ============================================================
   This is the ONLY file you need to touch to manage the shop.
   Add a product, remove one, change a price, add a whole new
   category — none of it requires editing index.html.

   HOW CATEGORIES WORK
   --------------------
   A product's "category" field is just a short id you make up,
   e.g. "flosser" or "mouthguards" or "kids". You do NOT need to
   register it anywhere else first — the site automatically finds
   every category used in PRODUCTS below and builds a filter tab
   for it. The tab label is auto-generated from the id (e.g.
   "electric-brush" becomes "Electric Brush").

   If you want a specific label instead of the auto-generated one
   (or want to control the ORDER tabs appear in), add an entry to
   the CATEGORY_LABELS list further down — that step is optional.

   PRODUCT FIELDS
   --------------
   - id        : unique code for the product, letters/numbers/dashes only,
                 no two products can share one, e.g. "wf-pro-300"
   - category  : short category id, see above, e.g. "flosser"
   - name      : product name shown to the customer
   - tagline   : one short line under the name
   - price     : current price in EGP (plain number, no commas, no "EGP")
   - oldPrice  : price before discount — set to null if there's no discount
   - badge     : small tag on the card, e.g. "Best Seller" — set to null for none
   - warranty  : warranty text shown on the card, e.g. "6 months" or
                 "1 year" or "No warranty" — set to null to hide this line.
                 IMPORTANT: put the REAL warranty for that exact product here,
                 since it's different per brand/device — never a site-wide claim.
   - icon      : which built-in picture to show if you don't have a real
                 photo. Pick one of:
                 "flosser" | "flosserMini" | "flosserStation" |
                 "brush" | "brushPro" | "brushKids" |
                 "heads" | "tips" | "rinse" | "paste"
   - image     : (OPTIONAL) path to a real product photo, e.g.
                 "images/aquaclean-pro-300.jpg". If you set this, the
                 photo is shown instead of the icon. Leave it out (or
                 set to null) to keep using the icon.
                 Photo tips: square-ish photos work best (roughly
                 800x800px), JPG or WebP, keep each file under ~200KB
                 so the site stays fast. Put all photos in an "images"
                 folder next to index.html, then reference them here as
                 "images/filename.jpg".
   - features  : list of short bullet points (2–4 works best)

   The WhatsApp "Order Now" message is generated automatically from
   the product name — you don't need to write it yourself.
   ============================================================ */

const STORE_INFO = {
  name: "RABEA DENTAL",
  whatsappNumber: "201000000000", // ⚠️ Replace with your real WhatsApp number (international format, no + and no leading 0)
  phoneDisplay: "01000000000",     // ⚠️ Number shown to customers for phone calls
  instagram: "https://instagram.com/rabea.dental", // ⚠️ Replace with your real Instagram link
  city: "Egypt — delivery nationwide",
};

// OPTIONAL: override the auto-generated label for a category, and/or
// control the order tabs appear in (top to bottom = left to right).
// You do NOT need an entry here for a category to work — see note above.
const CATEGORY_LABELS = {
  flosser: "Water Flossers",
  toothbrush: "Electric Toothbrushes",
  parts: "Replacement Parts",
  care: "Daily Care",
};

const PRODUCTS = [
  // ---------------- Water Flossers ----------------
  {
    id: "omegawaterjet",
    category: "flosser",
    name: "omega waterflosser ABB882",
    tagline: "Cordless rechargeable water flosser",
    price: 2000,
    oldPrice: null,
    badge: "Best Seller",
    warranty: "1 year",
    icon: "flosser",
    image: "images/omegawaterjet.jpg", // e.g. "images/aquaclean-pro-300.jpg" — once you add a real photo here, it replaces the icon automatically
    features: [
      "200ml tank — enough for a full session",
      "3 pressure settings for sensitive gums",
      "USB charge lasts up to 14 uses"
    ]
  },
  {
    id: "wf-travel-mini",
    category: "flosser",
    name: "AquaClean Travel Mini",
    tagline: "Compact size for travel and everyday bags",
    price: 850,
    oldPrice: null,
    badge: "Lightest",
    warranty: "3 months",
    icon: "flosserMini",
    features: [
      "Palm-sized, fits in any bag",
      "Detachable tank, easy to refill",
      "Battery lasts a week of daily use"
    ]
  },
  {
    id: "wf-family-station",
    category: "flosser",
    name: "AquaClean Family Station",
    tagline: "Countertop station for the whole family",
    price: 1950,
    oldPrice: 2400,
    badge: "Family Deal",
    warranty: "1 year",
    icon: "flosserStation",
    features: [
      "4 separate tips — one per family member",
      "Large 600ml water tank",
      "7 pressure levels, kids to adults"
    ]
  },

  // ---------------- Electric Toothbrushes ----------------
  {
    id: "h20brush",
    category: "toothbrush",
    name: "h20 electric toothbrush",
    tagline: ".",
    price: 1500,
    oldPrice: null,
    badge: null,
    warranty: "1 year",
    icon: "brush",
    image: "images/h20brush.jpg",
    features: [
      "31,000 strokes/min for deep cleaning",
      "3 speed settings for gum sensitivity",
      "Battery lasts up to 30 days per charge"
    ]
  },
  {
    id: "sb-x1-pro",
    category: "toothbrush",
    name: "SmartBrush X1 Pro",
    tagline: "Smart display with automatic cleaning timer",
    price: 1450,
    oldPrice: 1750,
    badge: "Most Advanced",
    warranty: "2 years",
    icon: "brushPro",
    features: [
      "LED screen shows mode and battery",
      "2-minute timer splits mouth into 4 zones",
      "5 cleaning modes + bonus whitening head"
    ]
  },
  {
    id: "sb-kids",
    category: "toothbrush",
    name: "SmartBrush Kids",
    tagline: "Electric toothbrush designed for kids",
    price: 550,
    oldPrice: null,
    badge: null,
    warranty: "6 months",
    icon: "brushKids",
    features: [
      "Gentle vibration, safe for baby teeth",
      "Fun, colorful design kids love",
      "Light + sound timer encourages brushing"
    ]
  },

  // ---------------- Replacement Parts ----------------
  {
    id: "parts-heads",
    category: "parts",
    name: "SmartBrush Heads",
    tagline: "Pack of 4 replacement heads — fits all SmartBrush models",
    price: 220,
    oldPrice: null,
    badge: null,
    warranty: null,
    icon: "heads",
    features: [
      "Soft bristles, gentle on gums",
      "Snaps on in seconds, no tools needed",
      "Recommended replacement every 3 months"
    ]
  },
  {
    id: "parts-tips",
    category: "parts",
    name: "AquaClean Tips",
    tagline: "Pack of 6 replacement tips for water flossers",
    price: 180,
    oldPrice: null,
    badge: null,
    warranty: null,
    icon: "tips",
    features: [
      "360° rotation for full coverage",
      "Color-coded, one per family member",
      "Compatible with all AquaClean devices"
    ]
  },

  // ---------------- Daily Care ----------------
  {
    id: "care-rinse",
    category: "care",
    name: "Fresh Mouthwash",
    tagline: "500ml — 24-hour protection against bacteria",
    price: 140,
    oldPrice: null,
    badge: null,
    warranty: null,
    icon: "rinse",
    features: [
      "Alcohol-free — won't dry out your mouth",
      "Fights bad breath at the source",
      "Refreshing mint flavor"
    ]
  },
  {
    id: "care-paste",
    category: "care",
    name: "Whitening Toothpaste",
    tagline: "Gentle daily whitening formula",
    price: 90,
    oldPrice: null,
    badge: null,
    warranty: null,
    icon: "paste",
    features: [
      "Gradually removes tea & coffee stains",
      "Works great with electric toothbrushes",
      "Dentist approved"
    ]
  }
];
