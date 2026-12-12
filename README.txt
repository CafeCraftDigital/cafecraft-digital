CAFÉCRAFT DIGITAL — WEBSITE SETUP

FILES
- index.html: website content and sections
- style.css: design, layout, mobile styling and animations
- script.js: mobile menu, pricing buttons, contact form and WhatsApp setup

BEFORE PUBLISHING
1. Open script.js.
2. Change whatsappNumber from 91XXXXXXXXXX to your WhatsApp number, digits only.
   Example format: 919876543210
3. Change email to an email address you can access.
4. In index.html, update the visible email address in the contact section if needed.
5. Replace the sample portfolio photos/projects with your own demo work as you create it.
   The three portfolio entries are clearly labelled concept projects, not real client projects.

CONTACT FORM
The form uses a mailto link. When a visitor submits it, their device opens their configured email app with the enquiry filled in. They must press Send. This is free and needs no backend, but it is less reliable than a hosted form service.
For a form that submits directly from the website, connect a form provider such as FormSubmit or Netlify Forms and follow its current verification/setup instructions. Test it before launch.

RUN LOCALLY
Open index.html in a browser. For a better development workflow, open the folder in VS Code and use the Live Server extension.

PUBLISH FREE WITH GITHUB PAGES
1. Create a public repository on GitHub.
2. Upload index.html, style.css, script.js and README.txt to the repository root.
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
