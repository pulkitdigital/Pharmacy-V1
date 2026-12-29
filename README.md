# Roz Medical Store website

Information website for a medical store, built with React, React Router and Vite. It takes no orders and collects no prescriptions.

## Commands

| Command           | What it does                           |
| ----------------- | -------------------------------------- |
| `npm install`     | Install the packages (first time only) |
| `npm run dev`     | Run the site at http://localhost:5173  |
| `npm run build`   | Create the finished site in `dist`     |
| `npm run preview` | Look at the finished site              |
| `npm run lint`    | Check the code                         |
| `npm run format`  | Tidy the code layout                   |

## Folders

| Folder                   | Contents                                                                            |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `src/pages`              | One component per page                                                              |
| `src/components`         | Shared parts: header, footer, hero, cards, FAQ, tables, icons                       |
| `src/tools`              | Interactive parts: expiry checker, medicine list, refill strip, first aid checklist |
| `src/hooks`, `src/utils` | Shared logic                                                                        |
| `src/data`               | Store details, photos and search entries                                            |
| `src/styles`             | Styles                                                                              |
| `src/routes.jsx`         | List of pages, titles and descriptions                                              |

`index.html` is the single shell that Vite needs. It has no page content.

## Before publishing

1. Put the real details in `src/data/store.js` and set `SAMPLE` to `false`.
2. Ask the pharmacist to check the medicine advice.
3. Run `npm run build` and upload everything inside `dist` to the main folder of the domain.
