// Settings for the storefront (index.html) and the admin app (admin/index.html)
const CONFIG = {
  SUPABASE_URL: 'https://jnmporajfmngegoyprvz.supabase.co/rest/v1',            // <-- paste the "API URL" / "Project URL" from Supabase (Project Settings > Data API). Extra text after .supabase.co is fine.
  SUPABASE_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpubXBvcmFqZm1uZ2Vnb3lwcnZ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MzA0NjEsImV4cCI6MjExMjIwNjQ2MX0._3FxoLsv3VthcrUqhxoD4xkLUSkYqxdHnUnUIZo1xZ4',            // <-- the "Publishable key" (or legacy "anon" key) from Project Settings > API Keys. NOT the secret key.
  WHATSAPP: '8801832744383',   // orders go to this WhatsApp number (country code + number, digits only)
  TELEGRAM: '8801832744383',
  CURRENCY: '৳',
  LOW_STOCK: 3                 // sizes with this many or fewer show as low stock in the admin
};
