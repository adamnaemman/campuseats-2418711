**Live URL:** https://campuseats-2418711.web.app

## Vendors
 - Vendor 1 - My restaurant : Kek Tapak Kuda
 - Vendor 2 - 2411925 Muhammad Adam Iskandar
 - Vendor 3 - 2410493 Ismael Hafetz

## Summary Weekly
- Week 1 : 
- Week 2 : 
- Week 3 : This week I got to know how to add Checkout Page and also how to handle it. In my opinion, Checkout page is quite hard to implement because it has to much features like + and -. Then, we also make temporary dataset inside JSON. Before this, we used js as temp database. I know that JSON file have strictly format like double quotation.
- Week 4 : This week I learned custom hooks and Context. I moved the cart out of App into CartProvider and useCart, so any page can read the cart without prop drilling. I also added pages and routes with React Router, and my personal feature is the category filter kept in the URL (?cat=).
- Week 5 : I connected CampusEats to my own Firebase project and added real accounts: register, log in, Google sign-in and log out. AuthProvider listens with onAuthStateChanged, and ProtectedRoute sends a guest to /login and back to the page they wanted. My Week 5 step saves each user's preferred category under ce-category-<uid>.
- Week 6 : I moved the data into Cloud Firestore. Each vendor is a document in vendors, and the menu is a subcollection under it. Orders are one top-level collection, written in a batch with one order per vendor, and every page reads live with onSnapshot so a change in the console shows up without a refresh.
- Week 7 : I added a role field to users/{uid} and a RoleRoute, so students, vendors and admins see different pages. A student can apply as a vendor and the admin approves it, the vendor gets a dashboard with live orders and a menu manager, and every rule for users, vendors, menu and orders is in firestore.rules.
- Week 8 : I made the app faster and proved it works. The dashboard, admin and seed pages are lazy (React.lazy + Suspense), MenuItemCard is wrapped in memo with useCallback in the cart, and the category filter is a pure function in src/features.js used through useMemo. I added 11 tests in ViTest and React Testing Library (all pass), deployed to Firebase Hosting at https://campuseats-2418711.web.app with the SPA rewrite, and saved the M2 screenshots and answers in docs/m2 and REFLECTION.md.
- Week 9 : I made CampusEats an installable PWA. I added the icons and manifest (maskable icon + shortcuts "Orders" and "Kek Tapak Kuda"), linked them from index.html with an Apple touch icon, and wrote service worker public/sw.js myself: install caches the app shell and the hashed assets, activate deletes old caches, fetch is network first for pages and cache first for assets and skips /__/. It is registered only in the production build, there is an Install app button in the header, /sw.js is served no-cache, and the app opens offline after one visit.
- Week 10 : I replaced my hand-written service worker with Workbox through vite-plugin-pwa. The manifest moved into vite.config.js as JavaScript (maskable icon + my Kek Tapak Kuda shortcut), the old public/sw.js, public/manifest.webmanifest and src/registerSW.js are deleted, and the plugin generates dist/sw.js from the build so the lazy pages (DashboardPage, AdminPage, SeedPage) are precached too. Page URLs open offline from index.html through navigateFallback except the Firebase auth path in the denylist, menu photos use CacheFirst in a menu-images cache for 30 days, and ReloadPrompt shows "ready to work offline" and asks before switching to a new version. I also added the Offline behaviour table, and for my feature (digit 1) SVG category icons in public/category-icons that are precached and show offline.

- Week 11 : I made CampusEats work offline. Firestore now keeps a copy of the data in IndexedDB (persistentLocalCache with the multi-tab manager), so menus and orders load with no connection and writes made offline wait in a queue. I added useOnlineStatus (useSyncExternalStore on navigator.onLine), an OfflineBanner under the header, disabled Log in, Register and Google offline with a message, and a "Connect once to download the menus" message when the cache is empty. placeOrders returns the commit instead of awaiting it, useMyOrders passes fromCache, and each order shows "Waiting to send" while pending and "Saved copy from your last connection" when cached. A vendor adding a menu item offline gets the note "Saved on this device". I tested with DevTools Offline and saw the queued order reach the Firestore console when back online, and I added OfflineBanner.test.jsx (13 tests pass) and the Offline checklist below.

## Weekly Task

Week 1 :
- B1. Set up your repository [/]
- B2. Header component [/]
- B3. VendorCard component [/]
- B4. MenuItemCard component [/]
- B5. Footer component [/]
- B6. Compose everything in App [/]
- B7. Commit, push and tag [/]

Week 2 :

- B1. Move the data into scr/data/vendors.js [/]
- B2. Give components props [/]
- B3. Render lists with .map() [/]
- B4. Add state and events in App [/]
- B5. Your personal feature: Week 2 step [/]
- B6. AI log, commit, push and tag [/]

Week 3 :
- B1. Move the data behind a mock API [/]
- B2. Fetch the vendors in App [/]
- B3. A real cart (lifted to App) [/]
- B4. Cart page [/]
- B5. Checkout form with validation [/]
- B6. Your personal feature: Week 3 step [/]
- B7. AI log, commit, push and tag [/]

Week 4 :
- B1. Custom hooks [/]
- B2. Cart context [/]
- B3. Pages and routes [/]
- B4. Your personal feature: Week 4 step [/]
- B5. AI log, commit, push and tag [/]

Week 5 :
- B1. Connect CampusEats to your Firebase project [/]
- B2. AuthProvider and useAuth [/]
- B3. Friendly errors, login and register pages [/]
- B4. Protect the cart and orders, update the Header [/]
- B5. Your personal feature: Week 5 step [/]
- B6. AI log, commit, push and tag [/]

Week 6 :
- B1. Connect Firestore [/]
- B2. Services layer and seeding your data [/]
- B3. Read live with onSnapshot [/]
- B4. Place orders and track them live [/]
- B5. Change or cancel an order [/]
- B6. Your personal feature: Week 6 step [/]
- B7. AI log, commit, push and tag [/]

Week 7 :
- B1. Profiles and roles [/]
- B2. Apply as a vendor; the admin approves [/]
- B3. Vendor dashboard [/]
- B4. Menu photos (optional - used a photoUrl string, no Cloud Storage on Spark) [/]
- B5. Security rules [/]
- B6. Your personal feature: Week 7 step [/]
- B7. AI log, commit, push and tag [/]

Week 8 :
- B1. Performance: memo, useCallback, useMemo and lazy loading [/]
- B2. Tests with Vitest and React Testing Library [/]
- B3. Deploy to Firebase Hosting [/]
- B4. Your personal feature: Week 8 step (filterByCategory pure function + useMemo) [/]
- B5. AI log, commit, push and tag [/]

Week 9 :
- B1. Icons, manifest and phone layout [/]
- B2. The service worker [/]
- B3. Install button [/]
- B4. Test offline and deploy [/]
- B5. Your personal feature: Week 9 step (manifest shortcut to Kek Tapak Kuda category) [/]
- B6. AI log, commit, push and tag [/]

Week 10 :
- B1. Switch to vite-plugin-pwa [/]
- B2. Navigation fallback [/]
- B3. Runtime caching [/]
- B4. Update prompt [/]
- B5. Your personal feature: Week 10 step (SVG category icons, precached) [/]
- B6. AI log, commit, push and tag [/]

Week 11 :
- B1. Firestore offline persistence [/]
- B2. Online status in the UI [/]
- B3. Orders offline [/]
- B4. Vendor dashboard offline [/]
- B5. Test it [/]
- B6. Your personal feature: Week 11 step (category filter answered from the cache offline) [/]
- B7. AI log, commit, push and tag [/]

## Offline behaviour
 
| Request | Handled by | Strategy | Why |
|---|---|---|---|
 App shell (HTML, JS, CSS) | Precache | Precache | Opens instantly, offline |
 Page URLs (/, /vendor/:id) | navigateFallback | index.html | Every page URL gets the cached index.html, and React Router draws the right page from it, so a deep link like /orders still opens offline |
 /__/auth/ (Google sign-in) | Denylist | Network only | Google sign-in needs the network, so the fallback must not answer /__/ paths with index.html |
 Menu photos (links) | menu-images | CacheFirst (30 days) | A photo rarely changes, so caching it after the first view saves mobile data; expiration stops the cache growing for ever |
 Firestore and Auth | Firestore local cache | persistentLocalCache in IndexedDB (queued writes) | Switched on in Week 11: menus and orders load offline from IndexedDB, and writes made offline wait in Firestore's queue until the app is open online again, so the worker leaves those requests alone |

 ## Offline checklist

- [x] Visit home and one vendor online, go offline, reload: menus show
- [x] Place an order offline: the cart empties and "Waiting to send" shows
- [x] Reconnect: the label disappears and the order is in the Firestore console
- [x] Offline, Log in and Register are disabled with a message
- [x] Vendor adds a menu item offline: it syncs when back online

