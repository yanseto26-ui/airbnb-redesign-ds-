# Page 1: Home (Website Plan)

## 1. What pages are you building?
- Home
  - Address: `/`
  - Tab title: `Airbnb | Start Your Trip — Vacation Rentals & Stays`
  - For: browsing curated stays in South Korea, checking recent reservations, and searching by destination, dates, and guests.

## 2. Do you have a Figma link for each page?
- Home: `https://www.figma.com/design/Airbnb-UI-Kit-Community/Home?node-id=1-1` (exported in `testing_Airbnb_UI_Kit_(Community).zip` as `Home.png`)

## 3. What sections does each page have?
1. **Header**: brand logo (`airbnb-logo.png`), right actions ("Become a Host" link, globe language toggle button, profile menu button with `Type=Menu.svg` and `Type=Profile.svg` + notification indicator).
2. **Hero**: full-bleed background photo (`Start Your Trip with Airbnb.png`), display heading `"Start Your Trip with Airbnb"`, 5 service tabs (`All`, `Homes`, `Hotels`, `Experiences`, `Services` using `Type=All.png`, `Type=Homes.png`, `Type=Hotels.png`, `Type=Experiences.png`, `Type=Services.png`), and segmented search pill (`Where` destination input, `Check-in` date picker, `Check-out` date picker, `Who` guest stepper, and primary search button with `Type=Search.svg`).
3. **Reservation Strip**: section of 4 horizontal reservation summary cards (`Your reservation`) showing stay status (`UPCOMING` / `COMPLETED` / `CANCELED`), stay title, dates, thumbnail photo, and reservation code.
4. **Stay Grid ("Stay in South Korea")**: section heading, category filter chips (`All`, `Hotels`, `Motel`, `Guesthouse`, `Resort`), and a 4-column grid of 12 listing cards (each with multi-photo carousel, heart favorite toggle, location, subtitle, date range, nightly price in USD, and star rating).
5. **Footer**: `"Inspiration for future getaways"` tabbed directory (`Popular`, `Arts & culture`, `Beach`, `Mountains`, `Outdoors`, `Things to do`, `Travel tips & inspiration`, `Airbnb-friendly apartments`), 6-column destination links, 3-column site links (`Support`, `Hosting`, `Airbnb`), and bottom legal bar (`© 2026 Airbnb, Inc.`, `English (US)`, `$ USD`).

**Things the pages show**
- `Stay 2572 · Gangneung-si, South Korea` · `Near Anmok Beach · Entire home` · `Nov 13 – 18` · `$440 night` · `rating 4.98` · `picture stay-gangneung-main.png`
- `Bukchon Hanok Sanctuary · Jongno-gu, Seoul` · `Traditional courtyard hanok · Guesthouse` · `Oct 23 – 28` · `$289 night` · `rating 4.95` · `picture stay-bukchon-hanok.png`
- `Seongsu Industrial Loft · Seongdong-gu, Seoul` · `Designer loft near Seoul Forest · Hotels` · `Nov 2 – 7` · `$245 night` · `rating 4.91` · `picture stay-seongsu-loft.png`
- `Haeundae Oceanfront Villa · Busan, South Korea` · `Panoramic sea terrace · Resort` · `Dec 5 – 10` · `$390 night` · `rating 4.96` · `picture stay-busan-resort.png`
- *(Plus 8 additional curated Seoul & coastal listings covering Hotels, Motel, Guesthouse, and Resort categories.)*

## 4. What does each section do?
- **Header, logo**: returns to `/` and clears active search filters.
- **Hero, service tabs**: switches active tab (`All`, `Homes`, `Hotels`, `Experiences`, `Services`) and filters listings accordingly.
- **Hero, search bar**: typing in `Where`, selecting dates, or changing guest count filters the listing grid live when the Search button is clicked. If nothing matches, shows `"No stays found"` with a `"Reset filters"` button.
- **Reservation Strip, a reservation card**: goes to `/listing/stay-2572` (for upcoming/active stays) or opens reservation details modal.
- **Stay Grid, category chips**: selects `All`, `Hotels`, `Motel`, `Guesthouse`, or `Resort` and filters the 4-column grid.
- **Stay Grid, listing card**: clicking the card opens `/listing/:id` (Listing Detail). Clicking the heart icon toggles saved state without navigating. Clicking prev/next arrows cycles listing photos.
- **Footer, getaway tabs**: switches between `"Popular"`, `"Arts & culture"`, `"Beach"`, etc., updating the 6-column getaway grid.

## 5. Do you have design rules?
- Desktop frame width: `1440px` (content max width `1280px`)
- Left and right page margin: `80px`
- Space between sections: `48px`
- Space between listing cards (gap): `24px`
- Cards in one row: `4` on desktop
- Colours and typography come strictly from `tokens.css` (`#FF385C` / `#E61E4D -> #D70466` primary brand, `#222222` primary text, `#717171` secondary text, `#DDDDDD` subtle border).
