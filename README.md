# Mustanjid's Basket (MB)

Personal portfolio and blog of **Md Al Mustanjid**, built with Astro and Tailwind CSS, with content managed through Sveltia CMS.

🔗 **Live site:** https://mustanjid.github.io/
🛠️ **Content editor:** https://mustanjid.github.io/admin

## About

This site is my public home for research, projects, awards, certificates, and the occasional write-up. It is also where I keep notes from the "trenches" of software development: messy code, debugging sessions, and the small wins along the way.

## Sections

- **Home:** Intro, author information, and latest updates
- **Research:** Publications and research interests, with related publication links
- **Projects:** Project categories, details pages, and linked publications
- **Blog (Thoughts):** Posts with topic filtering
- **Moments:** Photo collections with captions, locations, and per-photo descriptions
- **Awards & Certificates:** Achievements with optional details and sharing

## Tech Stack

- **Astro:** Static site generation
- **TypeScript:** Type safety
- **Tailwind CSS:** Styling, with light and dark themes
- **MDX:** Markdown with embedded components
- **Sveltia CMS:** Browser-based content editing at `/admin`
- **GitHub Pages:** Hosting, deployed through GitHub Actions

## Content Editing

Content is managed in Sveltia CMS at `/admin`. Editable content includes:

- Home intro and author entries
- Projects, project categories, and research items
- Moments, with multiple photos per moment
- Awards, achievements, and certificates
- Social links, added or removed as a list

Changes saved in the CMS are committed to the repository and rebuilt by GitHub Actions.

## Local Development

### Prerequisites

- Node.js and npm

### Setup

```sh
git clone https://github.com/mustanjid/mustanjid.github.io.git
cd mustanjid.github.io
npm install
npm run dev       # start the dev server
npm run build     # build the production site
npm run preview   # preview the production build locally
```

## Deployment

Pushing to `main` triggers a GitHub Actions build and deploys the site to GitHub Pages.

## Credits

- Based on the [Tailwind Next.js Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) approach, reimplemented with Astro
- Favicon from [Flaticon](https://www.flaticon.com/free-icon/web-browser_3822393)

## License

MIT License

Copyright © Md Al Mustanjid

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
