# HealthKeep — UI/UX final project

Clickable implementation of the HealthKeep Figma design: a mobile app for booking appointments at a private clinic network with four branches in Almaty.

**Live demo:** https://ibrakhiiim.github.io/healthkeep/  
**Figma:** https://www.figma.com/design/GaKOkiYlCbVqzk5Za6jonY
**Presentation:** [docs/HealthKeep-presentation.pdf](docs/HealthKeep-presentation.pdf)  
**Demo login:** any phone number that starts with 7 (for example `701 234 56 78`), SMS code `1234`.

## Roles

| Role | What it can do |
|---|---|
| Guest | Browse clinics, services and prices. Booking asks to sign in. |
| Patient | Sign in by phone and SMS code, book a visit (clinic → service → doctor → date and time), choose who the visit is for and how to pay, reschedule or cancel, see test results, switch dark theme and language. |
| Doctor | See sessions by day, mark a visit as completed or no-show, upload a test result for the patient, see all patients of the week, set working days and hours, slot length, switch 7 fixed services on or off and type their prices. |

The app speaks English, Russian and Kazakh: switch on the sign-in screen or in Profile → Language.

The two roles share data: a booking made by the patient appears in the doctor's sessions, prices and working hours set by the doctor change what the patient sees, and a result uploaded by the doctor appears in the patient's Results tab.

## How the code matches Figma

- `style.css` uses the same token names as the Figma variables (`--color-bg-brand`, `--color-text-primary`, `--space-16`, `--radius-md` …). The `[data-theme="dark"]` block is the Dark mode of the Semantic collection.
- Components in CSS (`.btn`, `.chip`, `.slot`, `.card`, `.tab-item`, `.option`, `.check`, `.switch`, `.modal`, `.sheet`) match the Figma components and their variants (Default, Hover, Selected, Disabled, Error).
- The `state` object in `app.js` mirrors the prototype variables: `isLoggedIn`, `role`, `theme`, `selectedClinic`, `selectedService`, `selectedDoctor`, `selectedDate`, `selectedTime`, `bookingFor`, `paymentMethod`, `showModal`.

## Tech

Plain HTML, CSS and JavaScript, no build step. Data is stored in the browser (`localStorage`) and resets every day, so the demo always starts fresh.

```
index.html   page shell
style.css    design tokens (light/dark) and components
app.js       screens, state and interactions
i18n.js      Russian and Kazakh translations
```

Run locally: open `index.html` in a browser.

## Acknowledgements

Built with help from Claude (Anthropic) for code generation; design decisions, content and review by the team. Font: Inter (Google Fonts). Icons drawn in the style of Lucide.
