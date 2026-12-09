# HomeFinder

A property listing website built with Next.js. Users can browse houses, apartments and villas, view full property details, save favourites, and manage their profile and notifications.

> Status: front-end UI is built with dummy data. Real login, database and admin pages are still to do.

## Tech stack

- Next.js (App Router) with TypeScript
- Tailwind CSS v4
- lucide-react and react-icons for icons

## Getting started

The version required is node.js 20 or newer

```bash
git clone https://github.com/HariSharma7940/HomeFinder.git
cd HomeFinder
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Pages

| Route | What it is |
|---|---|
| `/login` | Login |
| `/register` | Create account |
| `/` | Dashboard with property search and list |
| `/properties/[id]` | Property detail |
| `/favourites` | Saved properties |
| `/notifications` | Property alerts |
| `/settings` | Profile summary, menu and logout |
| `/settings/profile` | Edit profile |
| `/settings/notifications` | Notification settings |

## Folder structure

```
app/
├── (auth)/        login and register (no navbar)
└── (main)/        pages that show the navbar
components/
├── forms/         LoginForm, RegisterForm, EditProfileForm
├── layout/        Logo, Navbar
├── notifications/ NotificationList
├── property/      PropertyCard, PropertyList, PropertyGallery, ...
├── settings/      NotificationSettings
└── ui/            Button, Input, Toggle, PageHeader
context/           FavouritesContext (saved hearts)
data/              dummy data (properties, notifications, user)
lib/               helpers (formatPrice)
types/             TypeScript types
public/images/     property photos (placeholders)
```

## Working together

1. Never push directly to `main`.
2. Start every task from the latest `main`:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feature/short-task-name
   ```
3. Commit small and often, with a prefix: `feat:`, `fix:`, `style:`, `docs:`, `refactor:`.
4. Push your branch and open a Pull Request on GitHub. Another person reviews it before it is merged.
5. Tell the team before editing shared files: `types/index.ts`, `data/properties.ts`, `app/globals.css`, `components/layout/Navbar.tsx`, `app/(main)/layout.tsx`.
6. Never commit secrets. Keep passwords and keys in `.env.local`, which is git-ignored.
7. Run `npm run lint` before opening a Pull Request.

## To do

- [ ] Admin pages: Manage Properties, Add, Edit, Delete
- [ ] Real login and register (API and database)
- [ ] Connect favourites and notifications to the backend
- [ ] Real property photos and video
- [ ] Real map for the property location