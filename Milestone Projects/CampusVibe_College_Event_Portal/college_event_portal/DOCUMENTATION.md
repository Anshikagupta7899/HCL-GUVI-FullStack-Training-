# Project Documentation — CampusVibe

## 1. Project overview
**Project name:** CampusVibe — Responsive College Event Portal  
**Objective:** To create a simple, responsive website where students can explore college-festival events, view schedules and announcements, register for activities, browse a gallery and contact the organising team.

## 2. Technologies
- HTML5: semantic page structure, navigation, forms and content.
- CSS3: colours, typography, layout, CSS Grid, Flexbox, hover states and media queries.
- JavaScript: mobile navigation, event category filtering and client-side form interactions.

## 3. Website modules
| Module | Description |
|---|---|
| Home | Festival introduction, featured events and announcement |
| Events | Event cards and category filters |
| Registration | Student details and event selection form |
| Schedule | Day-wise festival timetable |
| Gallery | Responsive gallery-style visual section |
| Contact | Organiser contact details and message form |

## 4. Responsive design
The layout uses a flexible container, CSS Grid and Flexbox. Media queries adjust navigation, cards, forms and gallery columns for tablet and mobile widths. The global `box-sizing: border-box` rule and `overflow-x: hidden` help prevent accidental horizontal overflow. Content remains vertically scrollable.

## 5. JavaScript functionality
- Mobile menu opens and closes on button click.
- Event filter buttons show cards by category.
- Registration form uses required fields, email validation and a 10-digit phone pattern.
- Contact form displays a front-end confirmation message.

## 6. How to run
Open `index.html` directly in a browser or run the folder through VS Code Live Server. No dependencies are required.

## 7. Testing checklist
- [ ] Open every page from the navigation.
- [ ] Test the menu at mobile width.
- [ ] Filter events by category.
- [ ] Submit the registration form with valid and invalid values.
- [ ] Submit the contact form.
- [ ] Check pages at desktop, tablet and mobile widths.
- [ ] Confirm there is no unwanted horizontal scrolling.
- [ ] Replace sample data and placeholder gallery visuals.

## 8. Limitations and future scope
This is a front-end academic project. Forms do not persist submissions or send emails. Future improvements can include a backend (Node.js/Express), database (MongoDB/MySQL), admin dashboard, unique registration IDs, email confirmations, event capacity tracking and real photo uploads.

## 9. Deployment
Push the source code to a GitHub repository. For GitHub Pages, open repository **Settings → Pages**, choose deployment from the `main` branch and `/ (root)` folder, then save. Wait for the deployment URL to appear. Alternatively, import the repository into Netlify and deploy it as a static site.
