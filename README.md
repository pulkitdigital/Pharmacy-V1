# Pharmacy website and stock template

One React app with two parts:

- **Website** (`/`): home, medicine list, services, send a prescription, about and contact pages, with licence and pharmacist details.
- **Admin panel** (`/admin`): medicines, batches, stock entries, Excel import, publishing, QR poster, website content, staff logins.

The design is fixed. Each pharmacy changes only its content, from the admin panel. Each client gets a separate copy with its own Firebase project and domain.

**Stack:** React 19, Vite, React Router, Firebase (Auth and Firestore), Cloudinary (photos).

## Try it now (demo mode)

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal. Without Firebase keys the app runs in demo mode: sample data, saved only in your browser.

### Admin ID and password

Set them in `.env.local`, then restart `npm run dev`:

```
ADMIN_NAME=Owner
ADMIN_EMAIL=owner@yourshop.in
ADMIN_PASSWORD=at least 8 characters
```

Open `/admin` and log in with them. The password itself never goes into the website files, only a one-way hash of it.

If they are empty, demo mode uses two sample logins: `owner@demo.in` and `staff@demo.in`, both with the password `demo123`.

**Without Firebase, this login is for trying the panel on your own computer.** The data sits in that browser, so the login is not real protection. For a live website, connect Firebase and create the owner with `npm run create-owner` (below).

If `npm run dev` says "Found another Vite dev process", the website is already running. Open the address in that message, or press Ctrl+C in the terminal that runs it and start again.

To reset the demo, clear this site's data in the browser.

## Set up a new client

### 1. Firebase

1. Create a project at console.firebase.google.com, in an account the client will own.
2. Add a **Web app** and copy its config values.
3. **Firestore Database:** create it in production mode, location `asia-south1` (Mumbai). The location cannot be changed later.
4. **Authentication:** turn on Email/Password.
5. **Project settings > Service accounts > Generate new private key.** Save the file in this folder as `service-account.json`. It is ignored by git. Never upload or share it.
6. After steps 3 and 4 below, run `npm run create-owner`. It creates the owner's login from `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env.local`. To change the password, edit it there and run the command again. That signs out every device.
7. Delete `service-account.json` when you are done.

The owner creates all other logins from the admin panel.

### 2. Cloudinary

Create an **unsigned** upload preset. Allow only `jpg, png, webp` and set a file size limit. Never put the API secret in this project.

### 3. Keys

```bash
cp .env.example .env.local
```

Fill in `.env.local`. It is ignored by git. `VITE_SITE_NAME` and `VITE_SITE_DESCRIPTION` are used for WhatsApp and Google previews, so set them for each client and rebuild if they change. The `ADMIN_` values are read only on your computer. Never put `VITE_` in front of them, because that would publish them.

### 4. Security rules

```bash
npm install -g firebase-tools
firebase login
firebase use --add
firebase deploy --only firestore:rules
```

**Do not go live before this step.** The rules are what keep purchase rates private.

### 5. Build and upload

```bash
npm run build
```

- **Hostinger:** upload everything inside `dist` to `public_html`, including the hidden `.htaccess` file. Without it, `/medicines` and `/admin` show a 404 on refresh.
- **Firebase Hosting:** `firebase deploy --only hosting`
- **Vercel:** connect the GitHub repository. Every push to `main` goes live. `vercel.json` sends every page address to the app.

Then add the live domain under **Authentication > Settings > Authorized domains**.

### 6. First login

1. **Website content:** fill in everything marked "required by FSDA", and the website address.
2. **Import from Excel:** upload the stock file.
3. **Publish and QR code:** press **Publish stock**, then print the counter poster.

## Weekly routine for the pharmacy

1. Export the stock report from the billing software as `.xlsx` or `.csv`.
2. Upload it in **Import from Excel** and check the preview.
3. Press **Publish stock**.

Visitors keep seeing the old list until step 3. The admin home page turns red after 7 days.

## Import file

The first row must hold headings. Needed: medicine name, batch, expiry, quantity, MRP. Other columns are optional. Accepted heading names are in `IMPORT_COLUMNS` in `src/lib/stock.js`; add a client's own heading there if it is not recognised. Old `.xls` files must be saved as `.xlsx` first.

A medicine is matched by name + manufacturer + pack. Its saved batches are replaced by the ones in the file.

## Folder structure

```
pharmacy-site/
├── index.html
├── .env                  Safe defaults, committed
├── .env.example          Copy to .env.local for each client
├── firestore.rules       Who can read and write what
├── firebase.json
├── vercel.json           Page addresses on Vercel
├── public/
│   ├── .htaccess         Page addresses on Hostinger
│   ├── demo/             Sample shop photos, see docs/photos.md
│   └── types/            Product photos used for every pharmacy
├── scripts/
│   ├── adminEnv.js       Reads the admin ID and password from .env.local
│   └── create-owner.js   Creates the owner's login in Firebase
├── src/
│   ├── main.jsx          Routes
│   ├── styles.css        The locked website design
│   ├── public/
│   │   ├── Site.jsx      Loading, header, footer, page addresses
│   │   ├── Home.jsx      Home page
│   │   ├── Medicines.jsx Medicine list page
│   │   ├── Pages.jsx     Services, Prescription, About, Contact, Photo credits
│   │   ├── sections.jsx  Parts used on several pages: photos, licence, hours, questions
│   │   ├── infographics.jsx  Stock bar, strip guide, opening hours, storage, prescription guide
│   │   ├── types.js      Which photo goes with a medicine type or service
│   │   ├── credits.js    Photographers and licences
│   │   ├── stockParts.jsx  Medicine rows and list messages
│   │   ├── Icon.jsx      Line icons
│   │   └── fonts/        Anek, Latin and Devanagari
│   ├── admin/
│   │   ├── Admin.jsx     Login, menu, shared data
│   │   ├── Dashboard.jsx Alerts
│   │   ├── Medicines.jsx Medicines, batches, stock entries
│   │   ├── Import.jsx    Excel and CSV import
│   │   ├── Publish.jsx   Publish and QR poster
│   │   ├── Content.jsx   Website content editor
│   │   ├── People.jsx    Stock history, staff logins
│   │   ├── ui.jsx        Shared form parts
│   │   └── admin.css     Admin panel styles, same colours and fonts as the website
│   ├── data/
│   │   ├── config.js     Picks Firebase or demo mode
│   │   ├── app.js        Firebase start-up
│   │   ├── cloudPublic.js  Firebase reads for visitors
│   │   ├── cloudAdmin.js   Firebase for the admin panel
│   │   ├── local.js      Demo mode, same functions
│   │   └── demo.js       Sample pharmacy and medicines
│   └── lib/
│       ├── stock.js      All stock rules and import logic
│       ├── content.js    List of editable fields and limits
│       ├── hours.js      Reads the opening hours for the Open now bar
│       └── upload.js     Photo resize and upload
└── tests/
    ├── stock.test.js     Stock logic
    ├── admin.test.js     Admin ID and password from env
    ├── hours.test.js     Opening hours
    └── rules.test.js     Security rules
```

**To add an editable field:** add it to `EMPTY` and `GROUPS` in `src/lib/content.js`, then show it in `src/public/` (`Home.jsx`, `Pages.jsx` or `sections.jsx`). The form builds itself.

## Photos and infographics

- Shop photos come from **Website content**. Until the pharmacy adds its own, sample photos show with a note saying so.
- The medicine type photos match these types: Tablet, Capsule, Syrup, Injection, Sachet, Ointment. Other types still appear in the list and its filter. Add more in `src/public/types.js` and credit them in `credits.js`.
- The stock bar counts the published list. The "Open now" bar shows only when the hours are one simple line, such as `Every day, 8 am to 10 pm`. Anything else shows as text.
- Have the pharmacist check the strip, storage and prescription guides before launch.

## Tests

```bash
npm test              # stock logic, admin login, opening hours
npm run test:rules    # security rules; needs Java and firebase-tools
```

Run `test:rules` once before the first client goes live, and after every change to `firestore.rules`.

## Known limits

- No billing, GST invoice or sales reports yet.
- Staff can see purchase rates in the admin panel.
- A staff login can be turned off here, but deleting it completely is done in the Firebase console.
- The website shows stock. It does not take orders or payments. The prescription form only writes a message in the visitor's own WhatsApp (or email, if no WhatsApp number is saved). Nothing is stored.
- FSDA details in this template come from news reports, not the signed circular (FSDA/OC/2026-27/3208). Check them with the district drug inspector.
