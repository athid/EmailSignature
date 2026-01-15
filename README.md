# Email Signature Generator

A web tool to generate professional email signatures based on the Beyond Talking template. Users can input personal and company information, optionally upload a logo/image, and the tool will generate a ready-to-use HTML email signature with base64-encoded images.

## Features

- Input form for signature information:
  - Name and Title
  - Company Name
  - Phone, Email, LinkedIn, Website
  - Postal Address
  - Optional logo/image upload
- Image upload with automatic base64 encoding
- Live preview of the generated signature
- Copy HTML to clipboard
- Download HTML file
- Responsive design
- Email-safe HTML template with extensive client compatibility

## Usage

1. Open `index.html` in a web browser
2. Fill in the form fields with your information:
   - Enter your name and job title
   - Add company name
   - Provide contact information (phone, email, LinkedIn, website)
   - Enter postal address (multi-line supported)
   - Optionally upload a logo/image
3. Click "Generate Signature"
4. Preview the signature in the preview panel
5. Copy the HTML code to clipboard or download as HTML file
6. Paste the HTML into your email client's signature settings

## Files

- `index.html` - Main HTML structure and form
- `styles.css` - Styling and layout for the generator UI
- `script.js` - JavaScript functionality for image processing and signature generation
- `signatur_v2.html` - Template reference (Beyond Talking signature template)
- `README.md` - This file

## How It Works

1. When an image is uploaded (optional), it's converted to base64 format using the FileReader API
2. The form data and base64 image (if provided) are combined to generate an HTML email signature
3. The signature uses table-based HTML structure (email-safe) with extensive CSS for email client compatibility
4. The generated HTML includes:
   - All email client-specific CSS overrides (Outlook, Gmail, Yahoo, Thunderbird, etc.)
   - Google Fonts integration (Inter and Manrope)
   - Proper link styling with orange color (#e06f43)
   - Company name in red (#d7451d)
5. The generated HTML can be copied or downloaded for direct use in email clients

## Template Details

The generator uses a template based on the Beyond Talking email signature design:
- Fonts: Inter (for text) and Manrope (for company name)
- Color scheme: Orange (#e06f43) for links, Red (#d7451d) for company name
- Email client compatibility: Extensive CSS overrides for Outlook, Gmail, Yahoo Mail, Thunderbird, and Apple Mail
- Table-based layout for maximum compatibility

## Browser Compatibility

Works in all modern browsers that support:
- FileReader API
- ES6+ JavaScript features
- CSS Grid

## Notes

- The generated HTML uses inline styles and extensive CSS overrides for maximum email client compatibility
- Images are embedded as base64 data URIs, so they work even when external images are blocked
- The template is designed to be email-safe and compatible with most email clients including Outlook
- Image upload is optional - you can generate signatures without a logo
- All fields are optional except that you should fill in at least some information to generate a meaningful signature
