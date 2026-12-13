CAFÉCRAFT DIGITAL — WEBSITE SETUP

FILES
- index.html: website content and sections
- style.css: design, layout, mobile styling and animations
- script.js: mobile menu, pricing buttons, WhatsApp/email setup and scroll animations
- brew-and-bloom-case-study.html: case study page for the Brew & Bloom concept
- ember-and-olive-case-study.html and crumb-and-co-case-study.html: case study pages for the other two concepts
- thank-you.html: page visitors land on after sending the contact form
- projects.html: portfolio overview page (linked from the Our work section)
- cafecraft-og-image.jpg: social share image (1200x630, keep under 300 KB)
- favicon-32.png, favicon.png (512), apple-touch-icon.png (180): site icons

BEFORE PUBLISHING
1. In script.js, check whatsappNumber (digits only, with country code) and email.
2. The visible email in the contact section is set from script.js, so change it only there.
3. Replace the stock photos on the portfolio cards with screenshots of your own demo sites as you build them.
   The portfolio entries are clearly labelled concept projects, not real client projects.
4. In index.html, the form's "_next" value must be the full URL of thank-you.html on your live site.
   Update it if your repository name or domain changes.

CONTACT FORM
The form posts to FormSubmit (formsubmit.co) and emails the enquiry to the address in the form's action URL.
The first submission after publishing sends an activation email to that address. Click the link in it once, then test the form again.
A hidden "_honey" field is included to reduce spam.

RUN LOCALLY
Open index.html in a browser. For a better development workflow, open the folder in VS Code and use the Live Server extension.

PUBLISH FREE WITH GITHUB PAGES
1. Create a public repository on GitHub.
2. Upload all files in this folder to the repository root.
3. Open repository Settings > Pages.
4. Under Build and deployment, select Deploy from a branch.
5. Choose branch main and folder /(root), then Save.
6. Wait for deployment. Your site URL will look like:
   https://YOUR-USERNAME.github.io/REPOSITORY-NAME/

NOTES
- GitHub Pages hosts static websites. This project does not include a database, login system, payment processing or booking engine.
- Google Fonts and Unsplash photos load from external services and need an internet connection.
- Confirm image licences and usage rights before using photos in commercial client work.
- Prices are editable example starting prices. Confirm scope, costs and terms with every client.
