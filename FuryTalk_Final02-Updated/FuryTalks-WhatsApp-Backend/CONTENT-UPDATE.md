# Latest change – focus on video shoots
- Removed the date, the event card, Past Events, the "Register Your Interest" form, the Events section and its menu/footer links, and the event tile in the at-a-glance strip. The page now says Fury Talks is currently focused on video shoots.
- Event data/renderer files (`js/events.js`, `js/data/events.js`, `js/data/config.js`) and the event poster images were deleted; nothing in the page reads them any more.
- `css/responsive.css` (loaded last) holds the mobile/tablet/laptop refinements.

# Fury Talks – latest update (unified theme, team/speaker reveal, backend-ready events)
- **One theme**: charcoal backgrounds (two close tones that alternate), ivory text, Fury red accents – `css/unified.css` (change the palette from its `:root` variables). The Our Initiatives section is unchanged (verified pixel-metrics identical).
- **Readability**: larger body text (17px desktop / 16px phones), 12px+ labels and buttons, higher-contrast text colours, consistent spacing between headings and paragraphs.
- **Our Team**: 7 profile cards (photo, name, designation + View Profile). Hidden until **Meet Our Team** is clicked. Data: `js/data/team.js`.
- **Our Speakers**: 10 profile cards, hidden until **Meet Our Speakers** is clicked; each has **View Profile**. Data: `js/data/speakers.js`.
- Team/speaker names and details are placeholders (member 1 = the founder already named on the site).

# Fury Talks – latest update (Home / About / Team / Events / Speakers)

All in `artifacts/furytalks/public/` (new stylesheet `css/polish.css`, same palette, fonts, buttons and card style as before).
- **Homepage**: hero shortened to one short introduction; the removed long text now sits at the top of About > About FuryTalks (nothing deleted).
- **About**: the five topic buttons are now ONE **Learn More** button. It opens a tab bar (About FuryTalks, Why FuryTalks, What We Do, Who We Are For, Our Philosophy); one tab is always open. Logic: `js/about.js` + existing `js/main.js`.
- **Our Team** (inside About, `#team`): exactly 7 cards. Edit `js/data/team.js`; photos are `images/team/member-1.jpg … member-7.jpg` (replace each file, keep the name). Member 1 is the founder already named on the site; members 2–7 are placeholders.
- **Speakers**: exactly 10 cards. Edit `js/data/speakers.js`; photos are `images/speakers/speaker-1.jpg … speaker-10.jpg` (placeholders, replace keeping the name). Names/bios are placeholders until confirmed.
- Placeholder photos are generated silhouettes, so there are no broken images before you upload yours.
- Build verified with `PORT=21397 BASE_PATH=/ pnpm --filter @workspace/furytalks run build` (dist/public regenerated with the real Vite).

# Fury Talks – website redesign & content integration (change summary)

## Design polish pass (latest)
Backgrounds are unchanged: every section keeps its existing dark / cream / blue-gradient background, dot patterns and glows. Only the content on top was improved.
- Hero: soft left shade for readable text, shorter copy (the "We provide a stage…" line moved into About), phone-friendly image position.
- New at-a-glance strip under the hero (date, 6 initiatives, 13 kinds of changemakers, 7 selection steps — all real figures from the content).
- Photography: new compositions cropped from the project's own two photos (`images/sections/`, see README there) for Community, Speakers, Events, Partnerships and all six initiative cards. No outside stock photos were added (none could be downloaded or licence-checked offline).
- Varied layouts: image + text splits (Community, Speakers), wide highlight boxes (membership, speaker policy), photo banner (Partnerships), icon cards (community, participation, partnerships, volunteer roles), compact rows on phones.
- Details: consistent radius/shadows, hover lift on cards, gentle scroll reveal (off for reduced-motion), section divider lines, visible keyboard focus.

# Earlier changes

Same Fury Talks identity (hero, fonts, red/charcoal/cream palette, imagery, forms styling); the one long page was reorganised into
clear sections with a sticky top navigation. Approved wording from `Fury Talks Website.docx` is preserved; detail text now opens on demand.

## Structure (all in `artifacts/furytalks/public/`)
- **Sticky navigation** (Home, About Us, Our Initiatives, Events, Speakers, Community, Partnerships, Careers & Volunteering, Watch FuryTalks, FAQs, Contact),
  active-section highlight, responsive menu below 1200px.
- **Home/hero → About** (short intro + 5 buttons: About Us, Why FuryTalks?, What We Do, Who We Are For, Our Philosophy; each opens its full text with an animation).
- **Our Initiatives**: 6 cards with a visual, short intro and a Read More that opens the full description.
- **Speakers**: info cards, selection policy, process, **Nominate a Speaker → official Google Form**; speaker cards appear automatically once speakers are added.
- **Community**, **Partnerships**, **Careers & Volunteering** (**Apply → official Google Form**), **Watch FuryTalks** (Videos, Event Highlights, Photographs, Media Coverage),
  **FAQs** (15, accordion), **Contact**, **footer**.
- Alternating dark / cream / blue-gradient sections with subtle patterns, soft shadows and red accents (`css/theme.css`; `css/content.css` for shared components).

## Forms
- Nominations: every "Nominate a Speaker" button opens `https://forms.gle/dnZtWxsa4kccfa7L7` in a new tab. The custom speaker form was removed.
- Internship / volunteership: every apply button opens `https://forms.gle/oShdbS6MvG9srEJ9A` in a new tab. The custom volunteer form was removed.
  Neither uses WhatsApp. (The short forms.gle links cannot be embedded reliably, so they open in a new tab, which works on mobile.)
- Still using the existing WhatsApp click-to-chat flow: event-interest, community, and partnership enquiry forms.

## How to update content
- `js/data/site.js`: form links, WhatsApp, phone, website, social links.  `js/data/speakers.js`: speakers (empty = nomination invitation).
- `js/data/media.js`: YouTube links (`videos`, category `'Highlight'` for event highlights), `photos`, `coverage` (media articles).

## SEO
Title, description, Open Graph/Twitter tags, JSON-LD (Organization), `robots.txt`, `sitemap.xml`, `images/og-image.jpg` (1200x630), alt text, lazy-loaded images.
**Replace `https://YOUR-DOMAIN` (index.html canonical / og:url / og:image / twitter:image, sitemap.xml, robots.txt) with the live address.**

## Build
`vite` could not be installed where this work was done (no network), so `dist/public/` was regenerated with a script that mirrors
`vite build` for this config (CSS bundled + minified into one hashed file, HTML asset references hashed, `public/` copied). Source and dist match.
Please run the official build on your side: `PORT=21397 BASE_PATH=/ pnpm --filter @workspace/furytalks run build`.

## Still needs the owner
- Live domain (see SEO), official email/phone confirmation (site.js currently has furytalks@gmail.com and +91 8800219630, used for both WhatsApp and the phone link),
  Website URL, LinkedIn / YouTube / Facebook links, venue, hosting partner and registration details, policy pages, speaker details, videos/photos/coverage.
- Membership note in Community is shown as written in the Word doc ("should be based on…"); reword once the policy exists.

# Team and Speakers
- Team: `public/js/data/team.js` (7 profiles) · photos `public/images/team/member-1.jpg … member-7.jpg`
- Speakers: `public/js/data/speakers.js` (10 profiles) · photos `public/images/speakers/speaker-1.jpg … speaker-10.jpg`
- Replace a photo by keeping the same file name, or change the `photo` path. Names/designations/bios are placeholders until you fill them in.
