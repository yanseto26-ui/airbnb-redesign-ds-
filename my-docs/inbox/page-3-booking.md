# Page 3: Booking Confirmation (Website Plan)

## 1. What pages are you building?
- Booking Confirmation
  - Address: `/booking`
  - Tab title: `Confirm and pay | Airbnb`
  - For: reviewing trip dates, guests, payment timing, and itemized price details to complete a demo reservation.

## 2. Do you have a Figma link for each page?
- Booking Confirmation: `https://www.figma.com/design/Airbnb-UI-Kit-Community/Booking?node-id=3-1` (exported in `testing_Airbnb_UI_Kit_(Community).zip` as `Booking.png`)

## 3. What sections does each page have?
1. **Header**: brand logo (`airbnb-logo.png`) and right account controls.
2. **Page Heading**: circular Back arrow button (`Type=Previous.svg`) + `"Confirm and pay"` heading.
3. **Checkout Two-Column Body**:
   - **Left column (3-step progressive accordion)**:
     - **Step 1: Choose when to pay** — 3 radio cards (`Pay $2,400.00 now`, `Pay $0 now`, `Pay in 3 payments with Klarna`), `"More info"` links, and secondary dark `"Next"` button.
     - **Step 2: Add a payment method** — selectable payment method (`Credit or debit card`, `Apple Pay`, `Google Pay`) + card form fields + `"Next"` button.
     - **Step 3: Review your reservation** — cancellation policy summary + primary gradient `"Confirm and pay"` button.
   - **Right column (Summary Card + Callout)**:
     - Summary card with listing thumbnail, title (`STAY 2572`), rating (`★ 4.98 (487)` · `Guest favourite`), free cancellation policy, `Dates` row with `"Change"` button, `Guests` row with `"Change"` button, itemized `Price details`, `Total (USD)`, and `"Price breakdown"` link.
     - Pink-tinted callout card: `"Rare find! This place is usually booked"`.
4. **Footer**: shared `"Inspiration for future getaways"` and legal footer.

## 4. What does each section do?
- **Page Heading, Back button**: navigates back to `/listing/:id`.
- **Step 1, radio cards & "Next" button**: selects payment schedule and advances to Step 2.
- **Step 2, payment inputs & "Next" button**: validates demo fields and advances to Step 3.
- **Step 3, "Confirm and pay" button**: displays `"Reservation Confirmed (Demo)"` confirmation card with reservation code (e.g., `HMK8429XP`) and `"Return to Home"` button.
- **Summary Card, "Change" buttons**: allows inline editing of check-in/check-out dates or guest count and recalculates totals immediately.

## 5. Do you have design rules?
- Same rules as Home and Listing Detail (`1440px` frame, `80px` side margins, `48px` section gap, consistent `$ USD` currency across all 3 pages, `tokens.css` variables only).
