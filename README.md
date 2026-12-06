# Beyond the Salute: *Thank You for Your Service*

One-page campaign site for a **fictional** veteran advocacy organization, built for a COMM 201 media project.

- **Organization:** Beyond the Salute
- **Campaign:** Thank You for Your Service
- **Primary statement:** A thank you is not enough.
- **Supporting statement:** Honor service with action.

## Stack

Plain static site: no build step, no framework, no dependencies.

```
index.html        page markup (all sections)
css/styles.css    design tokens (top of file) + all styles
js/main.js        small enhancements: header on scroll, mobile menu, fade-in
assets/           final media goes here (see below)
```

Fonts load from Google Fonts (Archivo, Public Sans, IBM Plex Mono) with system fallbacks.

## View it locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000. To publish, upload the whole folder to any static host (GitHub Pages, Netlify, Vercel, a school server).

## Where final assets go

Each slot is marked in `index.html` with an HTML comment that contains the exact replacement markup.

| Asset | Put the file here | Then edit |
|---|---|---|
| **PSA video** | `assets/video/thank-you-for-your-service.mp4` (must be under 100 MB for GitHub). **Added.** | Nothing. The page detects the file, replaces the title card with a player sized to the video, and changes the top button to "Watch the PSA". The thumbnail shown before play is `assets/video/psa-poster.jpg` (**added**); replace that file to change it. |
| **Static ad** | `assets/ad/thank-you-for-your-service-ad.jpg` (4:5, about 1600 × 2000 px) | Replace the `.ad-placeholder` div with the `<img>` snippet in the comment. Write real alt text that describes the image and repeats the ad's words. Different ratio? Change `aspect-ratio` on `.media-frame--ad` in the CSS. |
| **Logo** | `assets/logo/beyond-the-salute-mark.svg` (and optionally `favicon.svg`) | Replace the inline `<svg class="brand-mark">` in the header. Uncomment the favicon `<link>` in `<head>`. |
| **Hero still** (optional) | `assets/images/hero.jpg` (2400 px+ wide, a PSA frame) | Uncomment the `<img>` inside `.hero-media`. A dark overlay is applied automatically so the headline stays readable. Keep `alt=""` since it's decorative. |
| **Share image** (optional) | `assets/images/og-share.jpg` (1200 × 630) | Uncomment the `og:image` meta tag in `<head>`. |

## Links

The Take Action section follows the PSA: **Donate, Advocate, Volunteer**. Every external link was checked on 2026-12-06 and goes to the organization's own site.

| Action | Links |
|---|---|
| Donate | National Coalition for Homeless Veterans (nchv.org/donate), U.S.VETS (usvets.org/donate) |
| Advocate | Find your U.S. Representative (house.gov), Contact your U.S. Senators (senate.gov), VA Homeless Programs (department.va.gov/homeless), plus a "Copy campaign link" button |
| Volunteer | Volunteer with the VA (volunteer.va.gov), U.S.VETS (usvets.org/take-action/volunteer), Volunteers of America (voa.org/volunteer) |

- **Find Veteran Resources** points to https://www.va.gov/. **Learn More** scrolls back to *Why It Matters*.
- Hotlines shown: Veterans Crisis Line (dial 988, then press 1) and the VA National Call Center for Homeless Veterans (877-424-3838), both confirmed on va.gov.
- Beyond the Salute itself never collects donations or offers services; the page says so next to the links and in the footer.

## Content rules this site follows

- The footer states that the organization is fictional. Keep that disclosure.
- No donation processing, and no claims that the organization has helped anyone.
- No statistics, testimonials, partners, or sponsors. Add statistics only with verified sources.
- The PSA's veteran is identified on the page as a fictional character.

## Editing the look

All colors, fonts, the type scale, and spacing are CSS custom properties in the `:root` block at the top of `css/styles.css`.
