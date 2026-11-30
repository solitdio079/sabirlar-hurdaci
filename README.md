# Sabırlar · Kastamonu Hurdacı

Netlify-ready static Turkish website for **https://kastamonuhurdaci.sabirlar.com**.

Business phone and WhatsApp: **0546 510 61 72** (`+905465106172`).

## Run locally

Requires Node 22 or newer. The project has no external npm dependencies.

```sh
npm run build
npm run dev
```

Open the local URL printed by the server (default: http://127.0.0.1:4175). `PORT` can override the local port. Re-run `npm run build` after editing content, styles, or scripts, then reload the preview.

```sh
npm run verify
```

This builds the site and checks the generated pages, local links, metadata, JSON-LD, phone links, and service destinations.

## GitHub → Netlify

Push this entire project folder to your GitHub repository and connect that repository to Netlify. `netlify.toml` supplies:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `22`
- No environment secrets, backend or database required

Leave Netlify’s base directory blank if this folder is the repository root. If you put it inside another repository, set the base directory to that folder instead.

Every service is a real generated HTML page. **Do not add an SPA catch-all redirect** (`/* /index.html 200`); that would mask missing pages. The generated `404.html` handles unknown URLs.

The generated `dist/` folder is ignored by Git because Netlify builds it from source. For a manual drag-and-drop deployment, build first and upload `dist/` instead.

## Connect the production subdomain

1. After Netlify’s first successful deployment, add `kastamonuhurdaci.sabirlar.com` as the site’s custom domain.
2. In the DNS provider for `sabirlar.com`, create the subdomain record that Netlify requests. Use the Netlify site hostname shown for this deployment as the target; there is no hard-coded target in this project.
3. Let Netlify verify the domain and provision HTTPS. Keep the existing main `sabirlar.com` website and its DNS records in place.
4. Set this subdomain as the primary domain. The content, canonical URLs, social URLs, schema and sitemap already use it.
5. Verify the domain in Google Search Console and submit `https://kastamonuhurdaci.sabirlar.com/sitemap.xml`.

This is a normal project folder at `/Users/djokokeita/repos/sabirlar-hurdaci`. Open this folder in VS Code and add it to your new GitHub repository. You do not need a ZIP archive. This project has not been uploaded to GitHub or deployed. Custom domain setup and DNS changes have not been performed.

## Content and assets

- `src/config.json`: production domain, business name, phone, WhatsApp and YouTube video ID.
- `src/content.json`: six services and twenty districts, adapted from the user’s supplied Kastamonu Hurdacı website and matching local source.
- `scripts/build.mjs`: static page templates and metadata.
- `public/style.css`: responsive design.
- `public/app.js`: menu, inquiry preview, district search and video controls.
- `public/images/`: original Sabırlar logo, original video poster, and seven new illustrative images generated using the built-in image_gen tool. Prompts and asset paths are in `IMAGE-PROMPTS.json`.

Logo and red/navy colors come from **https://sabirlar.com/**. The hero embeds the same YouTube video, `ekuTP-Mc2MY`, through YouTube’s privacy-enhanced player. The local video poster was downloaded from that video’s thumbnail. No video re-upload is needed. Desktop uses the original video thumbnail; mobile uses a new illustrative recycling-yard poster when playback is unavailable. Motion-reduction preferences prevent automatic startup. A pause/play button is included. On mobile, the video frames the headline and contact buttons, while the inquiry form sits below on a clean background.

Content source: **https://xn--kastamonuhurdac-mlc.com/**. The user’s chosen new contact number replaces that source’s old number everywhere. The location supplied by the user is **Kuzeykent Sanayi, Kastamonu Merkez**, and is included in contact copy and business metadata. No building number, exact map pin, prices, branch network, hours, licenses, ratings or testimonials were invented.

Design reference: **https://webmarce.com/html/scrapcar/** (the live preview of the supplied ThemeForest template). The layout is implemented afresh; no template source code, icons or images were copied.

## WhatsApp form behavior

1. The hero’s small form opens `/iletisim/` with the selected material and district prefilled.
2. The full form asks for district, material and approximate quantity, with optional name and notes.
3. “Mesajı hazırla” creates a local message preview.
4. “WhatsApp’ta aç” opens a prepared chat to **0546 510 61 72**. The visitor sends the message inside WhatsApp and can attach photographs there.

Nothing is sent automatically or stored by this site. No Netlify Forms submission or email backend is used. The privacy page explains WhatsApp and the third-party YouTube embed.

## Search and ads

The main H1 is **Kastamonu Hurdacı**. Each service has a unique title, description, canonical URL, service schema, breadcrumb and substantive content. HTML is generated at build time and is readable without JavaScript. Open Graph tags and a sitemap are included.

Netlify deploy previews and branch deploys are generated with `noindex` and a disallowing robots.txt when Netlify’s `CONTEXT` is not `production`. The production build is indexable. The canonical origin always remains the intended production subdomain.

`ADS-SITELINKS.csv` contains six suggested service sitelink texts, two description lines and final URLs for entering into Google Ads. Text lengths were checked (25-character link labels and 35-character description lines). No campaign, budget or ad upload has been created.

### Service destinations

| Service | URL path |
| --- | --- |
| Bakır Hurda Alımı | `/hizmetler/bakir-hurda/` |
| Kablo Hurda Alımı | `/hizmetler/kablo-hurda/` |
| Demir Hurda Alımı | `/hizmetler/demir-hurda/` |
| Alüminyum Hurda Alımı | `/hizmetler/aluminyum-hurda/` |
| Sarı / Pirinç Hurda Alımı | `/hizmetler/sari-hurda/` |
| Toplu Hurda Alımı | `/hizmetler/toplu-hurda/` |

Additional destinations: `/hizmetler/`, `/hurda-fiyatlari/`, `/hizmet-bolgeleri/`, `/iletisim/`, `/gizlilik/`.

Google Tag Manager container `GTM-W63JP7H8` is installed on every page. WhatsApp activations push `whatsapp_click` to the data layer; page loads, phone links and message preview submissions do not push this conversion event. See [ads/WHATSAPP-TRACKING.md](ads/WHATSAPP-TRACKING.md) for required GTM and Google Ads configuration. The container must be configured and published separately. Contact clicks are not confirmed completed calls, sent messages or sales. Organic ranking and paid ad position cannot be guaranteed by website copy or headings.

## Validation completed

- Production build and generated HTML checks passed.
- Desktop and 390px mobile layout inspected.
- YouTube hero playback verified.
- Mobile navigation, Turkish district filtering and service navigation tested.
- Hero inquiry selections prefill the contact form.
- Message preview and the final WhatsApp destination verified using the updated number.


The old images copied from the Kastamonu Hurdacı site have been removed from this project at the user’s request. The seven replacement WebP images are generated illustrative visuals and are labelled as representative imagery; they do not claim to show the actual business premises or inventory.

## Complete Search campaign handoff

Open `ads/START-HERE.md` for the campaign structure and file guide. `ads/AD-COPY-TR.md` contains eight Turkish responsive search ads (15 headlines and 4 descriptions each). CSVs contain the ads, exact/phrase keywords, negative keywords, callouts and six service sitelinks. All assets are draft/paused; nothing was uploaded to Google Ads. Keyword volumes have not been measured.
