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

| Login | Email | Password |
|---|---|---|
| Owner | owner@demo.in | demo123 |
| Staff | staff@demo.in | demo123 |

These logins do not exist once Firebase is connected. To reset the demo, clear this site's data in the browser.

## Set up a new client

### 1. Firebase

1. Create a project at console.firebase.google.com, in an account the client will own.
2. Add a **Web app** and copy its config values.
3. **Firestore Database:** create it in production mode, location `asia-south1` (Mumbai). The location cannot be changed later.
4. **Authentication:** turn on Email/Password.
5. **Authentication > Users > Add user:** create the owner's login. Copy its **User UID**.
6. **Firestore > Start collection** `users`. Use the UID as the document ID and add:

| Field | Type | Value |
|---|---|---|
| `name` | string | Owner's name |
| `email` | string | Owner's email |
| `role` | string | `owner` |
| `active` | boolean | `true` |

This is done by hand once. The owner creates all other logins from the admin panel.

### 2. Cloudinary

Create an **unsigned** upload preset. Allow only `jpg, png, webp` and set a file size limit. Never put the API secret in this project.

### 3. Keys

```bash
cp .env.example .env.local
```

Fill in `.env.local`. It is ignored by git. `VITE_SITE_NAME` and `VITE_SITE_DESCRIPTION` are used for WhatsApp and Google previews, so set them for each client and rebuild if they change.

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
├── public/
│   ├── .htaccess         Page addresses on Hostinger
│   └── demo/             Sample photos, see docs/photos.md
├── src/
│   ├── main.jsx          Routes
│   ├── styles.css        The locked website design
│   ├── public/
│   │   ├── Site.jsx      Loading, header, footer, page addresses
│   │   ├── Home.jsx      Home page
│   │   ├── Medicines.jsx Medicine list page
│   │   ├── Pages.jsx     Services, Prescription, About, Contact
│   │   ├── sections.jsx  Parts used on several pages: photos, licence, hours, questions
│   │   ├── stockParts.jsx  Medicine rows, cards and list messages
│   │   ├── Icon.jsx      Line icons
│   │   └── fonts/        Instrument Serif, Tiro Devanagari and Poppins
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
│       └── upload.js     Photo resize and upload
└── tests/
    ├── stock.test.js     Stock logic
    └── rules.test.js     Security rules
```

**To add an editable field:** add it to `EMPTY` and `GROUPS` in `src/lib/content.js`, then show it in `src/public/` (`Home.jsx`, `Pages.jsx` or `sections.jsx`). The form builds itself.

## Tests

```bash
npm test              # stock logic
npm run test:rules    # security rules; needs Java and firebase-tools
```

Run `test:rules` once before the first client goes live, and after every change to `firestore.rules`.

## Known limits

- No billing, GST invoice or sales reports yet.
- Staff can see purchase rates in the admin panel.
- A staff login can be turned off here, but deleting it completely is done in the Firebase console.
- The website shows stock. It does not take orders or payments. The prescription form only writes a message in the visitor's own WhatsApp (or email, if no WhatsApp number is saved). Nothing is stored.
- FSDA details in this template come from news reports, not the signed circular (FSDA/OC/2026-27/3208). Check them with the district drug inspector.
