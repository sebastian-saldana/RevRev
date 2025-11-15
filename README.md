Jekyll Neo-Anime Site - Template
================================

What's included:
- Jekyll config and collections for comics & novels
- Neo-anime style CSS with glow accents and responsive layout
- main.js with dark/light toggle and comic reader (keyboard + click)
- Layouts: default, comic, novel, art
- Example content files

How to use locally:
1. Install Ruby & Jekyll: https://jekyllrb.com/docs/installation/
2. In this folder run:
   gem install jekyll bundler
   bundle exec jekyll serve
3. Open http://localhost:4000

Deploy to GitHub Pages (project site):
1. Create a new GitHub repository (e.g. mysite).
2. Initialize git here and push:
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
3. In GitHub > Settings > Pages > Source: choose main branch / (root) and save.
   Wait a few minutes; your site will be served at https://<your-username>.github.io/<your-repo>/

Deploy as a user site (optional - username.github.io):
1. Create a repo named exactly: <your-username>.github.io
2. Push the site there (same steps above). The site will be available at:
   https://<your-username>.github.io/

Notes:
- GitHub Pages builds Jekyll sites automatically. If you use plugins or non-allowed gems, use GitHub Actions to build and deploy.
- Replace placeholder images in assets/images/ with your artwork.
