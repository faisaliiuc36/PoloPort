// Settings for the storefront (index.html) and the admin app (admin/index.html)
const CONFIG = {
SUPABASE_URL: 'https://jnmporajfmngegoyprvz.supabase.co/rest/v1',            // <-- paste the "API URL" / "Project URL" from Supabase (Project Settings > Data API). Extra text after .supabase.co is fine.
  SUPABASE_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpubXBvcmFqZm1uZ2Vnb3lwcnZ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MzA0NjEsImV4cCI6MjExMjIwNjQ2MX0._3FxoLsv3VthcrUqhxoD4xkLUSkYqxdHnUnUIZo1xZ4',            // <-- the "Publishable key" (or legacy "anon" key) from Project Settings > API Keys. NOT the secret key.
    WHATSAPP: '8801832744383',   // orders go to this WhatsApp number (country code + number, digits only)
  TELEGRAM: '8801832744383',
  CURRENCY: '৳',
  EMAIL: '',                   // optional: shows in the footer
  ADDRESS: '',                 // optional: shop / office address for the footer
  FACEBOOK: '',                // optional: full link to your Facebook page
  INSTAGRAM: '',               // optional: full link to your Instagram page
  BULK_TIERS: [                // <-- EXAMPLE numbers: change to your real bulk rates. 'off' = taka off EACH piece once the whole order reaches 'min' pieces. Use [] for no bulk rates.
    { min: 12, off: 100 },
    { min: 24, off: 150 }
  ],
  DELIVERY_ZONES: [           // <-- EXAMPLE charges and days: change to your real ones. Customers pick their area in the order sheet. Use [] to hide delivery.
    // name = English name, bn = Bangla name (optional), fee = taka, days = delivery time shown in the popup and footer (text, or { en:'...', bn:'...' })
    { name: 'Inside Dhaka',  bn: 'ঢাকার ভিতরে', fee: 70,  days: { en: '1-2 days', bn: '1-2 দিন' } },
    { name: 'Outside Dhaka', bn: 'ঢাকার বাইরে', fee: 130, days: { en: '3-5 days', bn: '3-5 দিন' } }
  ],
  FREE_DELIVERY_OVER: 0,      // free delivery when the order (after bulk discount) reaches this amount. 0 = never free
  INFO: {                      // <-- EXAMPLE texts: the "Delivery, payment & returns" block in the product popup, the order sheet and the footer. Each text is plain text or { en:'...', bn:'...' }. Set INFO: false to hide the block.
    pay: [                     // payment methods shown as small tags
      { en: 'bKash', bn: 'বিকাশ' },
      { en: 'Nagad', bn: 'নগদ' },
      { en: 'Cash on delivery', bn: 'ক্যাশ অন ডেলিভারি' }
    ],
    returns: { en: 'Wrong size or a damaged piece? Tell us within 3 days of delivery and we will exchange it.',
               bn: 'ভুল সাইজ বা ক্ষতিগ্রস্ত পণ্য? ডেলিভারির 3 দিনের মধ্যে জানান, আমরা বদলে দেব।' }
    // time: { en: 'Orders confirmed before 5pm go out the same day', bn: '...' }   // optional extra line under the delivery areas
  },
  SIZE_CHART: [                // <-- EXAMPLE measurements in INCHES: change to your real chest / length. The popup shows only the sizes a style has.
    { size: 'S',   chest: 38, length: 26 },
    { size: 'M',   chest: 40, length: 27 },
    { size: 'L',   chest: 42, length: 28 },
    { size: 'XL',  chest: 44, length: 29 },
    { size: 'XXL', chest: 46, length: 30 }
  ],
  BN_FONT: '',                 // optional: Bangla font from Google Fonts, e.g. 'Anek Bangla', 'Noto Sans Bengali', 'Baloo Da 2', 'Mukta'. Empty = Noto Serif Bengali.
  LOW_STOCK: 3                 // sizes with this many or fewer show as low stock in the admin
};
