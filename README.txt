POLOPORT — GITHUB PAGES EDITION

WHAT'S INCLUDED
- index.html: the storefront
- products.xlsx: product names, sizes and prices
- images/: product photos
- generate_manifest.py: creates images.json from the images folder
- .github/workflows/deploy.yml: automatically builds and deploys to GitHub Pages

PUBLISH ON FREE GITHUB
1. Sign in to GitHub and create a new PUBLIC repository, for example: poloport.
2. Upload all files and folders from this package to the repository root.
   IMPORTANT: include the hidden .github folder and its workflow file.
3. Commit the upload to the main branch (or master).
4. Open the repository's Settings > Pages.
5. Under Build and deployment > Source, choose "GitHub Actions".
6. Open the Actions tab and wait for "Build and deploy PoloPort to GitHub Pages" to finish successfully.
7. Your website URL will appear in Settings > Pages or in the completed workflow deployment.

ADDING MORE PRODUCT PHOTOS
1. Upload/copy the new image into the images folder in your GitHub repository.
2. Commit the change to main/master.
3. GitHub Actions detects the image, generates images.json and deploys the updated site.
4. Wait for the workflow to finish; then refresh the website.

EXCEL FORMAT
Image | Product Name | Available Size | Price

Example:
polo_1.webp | Botanical Ivory | M, L, XL | 550

IMPORTANT PRODUCT RULES
- Any image in images/ is displayed, even when there is no matching Excel row.
- If a matching Excel row exists, its product name, size and price are used.
- If size is blank or no Excel row exists: "Size not mentioned".
- If price is blank or no Excel row exists: "Price not mentioned".
- The Image cell must match the exact filename, including extension.
- Keep the Excel column headers as shown above.
- The first worksheet in products.xlsx is used.
- After changing products.xlsx, commit the change to GitHub to publish the update.

TECHNICAL NOTES
- GitHub Pages is static hosting; no Python server is needed for visitors.
- The website reads the Excel file in the visitor's browser using the SheetJS CDN.
- The image manifest is generated during every GitHub Actions deployment.
- The WhatsApp button opens a prefilled enquiry in WhatsApp; it does not send automatically.
- This is a free static hosting setup, subject to GitHub's current Pages usage limits.


UPDATE (v2): The site now builds the product list from products.xlsx.
To add a product: upload the photo to /images, add a row in products.xlsx (Image | Product Name | Available Size | Price), upload the new products.xlsx. images.json is only a fallback now.
Rows appear in Excel order. Photos without a row are not shown.
