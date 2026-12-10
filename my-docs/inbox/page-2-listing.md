# Page 2: Listing Detail (Website Plan)

## 1. What pages are you building?
- Listing Detail
  - Address: `/listing/:id`
  - Tab title: `Stay 2572 — Gangneung-si, South Korea | Airbnb`
  - For: inspecting a selected place's 5-photo gallery, host highlights, description, sleeping arrangements, amenities, and pricing before reserving.

## 2. Do you have a Figma link for each page?
- Listing Detail: `https://www.figma.com/design/Airbnb-UI-Kit-Community/Detail?node-id=2-1` (exported in `testing_Airbnb_UI_Kit_(Community).zip` as `Detail.png`)

## 3. What sections does each page have?
1. **Compact Header**: brand logo (`airbnb-logo.png`), centered compact search pill (`Anywhere | Any week | Add guests`), and right account controls.
2. **Listing Title Bar**: place title (`"Stay 2572 — Quiet Coastal Home near Anmok Beach"`), `"Share"` button, and `"Save"` toggle button.
3. **Photo Gallery**: 5-image bento grid (1 large hero image on the left, 4 smaller images in a 2x2 grid on the right) with `"Show all photos"` button.
4. **Main Two-Column Details**:
   - **Left column**:
     - Property subtitle (`"Entire home in Gangneung-si, South Korea"`) & capacity (`"4 guests · 2 bedrooms · 2 beds · 2 bathrooms"`)
     - Guest Favourite award card (`4.98` stars · `487 Reviews`)
     - 5 highlight rows using kit icons (`details-top.png`, `details-near.png`, `details-kitchen.png`, `details-cleanliness.png`, `details-host.png`)
     - Translation notice banner (`"Some info has been automatically translated. Show original"`)
     - Host description with `"Show more"` expandable text
     - `"Where you'll sleep"` bedroom cards (`Bedroom 1: 1 queen bed`, `Bedroom 2: 1 queen bed`)
   - **Right column (Sticky Reservation Card)**:
     - Nightly rate (`$500` strikethrough, `$440 night`) + rating (`★ 4.98 · 487 reviews`)
     - Interactive `CHECK-IN`, `CHECKOUT`, and `GUESTS` picker box
     - Primary gradient `"Reserve"` button
     - `"You won't be charged yet"` note + itemized price breakdown (`$440 x 5 nights = $2,200` / `$500 x 5 nights = $2,500`, `Long stay discount -$300`, `Cleaning fee $200`, `Service fee $0`, `Total before taxes $2,400`)
     - `"Report this listing"` link
5. **Footer**: shared `"Inspiration for future getaways"` and legal footer.

## 4. What does each section do?
- **Header, logo**: navigates back to Home (`/`).
- **Title Bar, "Share" button**: copies listing link and shows `"Link copied to clipboard"` confirmation toast.
- **Title Bar, "Save" button**: toggles saved heart state (`Save` ↔ `Saved`).
- **Photo Gallery, "Show all photos" button**: opens full-screen photo gallery modal.
- **Translation banner, "Show original" link**: toggles between translated English copy and original Korean host notes.
- **Description, "Show more" button**: opens full listing description drawer/modal.
- **Reservation Card, dates & guests**: changing nights or guests recalculates the subtotal and total before taxes live.
- **Reservation Card, "Reserve" button**: navigates to Booking Confirmation (`/booking`), carrying over the selected listing, dates, guest count, and price breakdown.

## 5. Do you have design rules?
- Same rules as Home (`1440px` frame, `80px` side margins, `48px` section gap, `tokens.css` variables only).
