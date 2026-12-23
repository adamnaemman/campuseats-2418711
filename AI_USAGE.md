# AI usage log
## Week 1- 
### Tool(s):- Gemini
### What I asked for:- I asked for guide me to answer the reflection question
### What I kept:- None
### What I changed:- None
### WHat I rejected:-  None
### Why:- One thing the AI got wrong and how I fixed it: None

## Week 2- 
### Tool(s):- Gemini 3.8 and Antigravity
### What I asked for:- I asked for guide me to build the B6, I build it first and then I copy and understand the structure of JSX for CategoryFilter component
### What I kept:- None
### What I changed:- None
### WHat I rejected:-  None
### Why:- One thing the AI got wrong and how I fixed it: None

## Week 3- 
### Tool(s):- DeepSeek V4.1 Flash 1017 by DeepSeek Harness
### What I asked for:- I asked it for help me to improvise all the features that have inside Lab Sheet. I also asked it to guide how to finish up this week task. 
### What I kept:- The foundation from Week 1 and Week 2
### What I changed:- Remove vendors.JS file and Add vendors.JSON file
### WHat I rejected:-  I rejected to add Popular features
### Why:- Because I think AI can provide the solution but I must confirm it that it is priority or not. I understand the AI solution before I retype to my campuseat repo
### One thing the AI got wrong and how I fixed it: None

## Week 4- 
### Tool(s):- DeepSeek V4.1 Flash 1017 by DeepSeek Harness
### What I asked for:- I asked it for help me to improvise all the features that have inside Lab Sheet. I also asked it to guide how to finish up this week task. 
### What I kept:- The foundation from Week 1, Week 2 and Week 3. Also, kept the 2 custom hooks (useLocalStorage, useVendors), the CartProvider shape, and the route table from the lab sheet.
### What I changed:- I moved CartPage.jsx from components folder to pages folder.
### WHat I rejected:-  I do not accept unnecessary commit, I also reject the its first B1 suggestion which is to add a new `pickedVendorId` state, because Lab sheet does not have it
### Why:- Because I think AI can provide the solution but I must confirm it that it is priority or not. I understand the AI solution before I retype to my campuseats repo
### One thing the AI got wrong and how I fixed it: None

## Week 5-
### Tool(s):- Deepseek v4.1 Flash through Hermes Agent
### What I asked for:- I asked it for guide me step by step through code and to test me with quiz questions about my own code. I typed every line myself; I did not let it write the code for me.
### What I kept:- I followed the based on the previous coding from Week 4
### What I changed:-  I changed the selectedCategory to """const [savedCategory, setSavedCategory] = useLocalStorage('ce-category-' + (user ? user.uid : 'guest'), 'All')"""
### What I rejected:- I do not rejected it's idea, I following it since it is correct from my understanding
### Why:- It is because everything make sense according to the flow of coding
### One thing the AI got wrong and how I fixed it:- None

## Week 6-
### Tool(s):- DeepSeek V4.1 Flash through Hermes Agent
### What I asked for:- I asked it to walk me through the Firestore steps (services layer, onSnapshot, orders in a batch, live status) and to check my code step by step while I typed and tested each part.
### What I kept:- The lab sheet structure: a services layer with subscribe functions, the useVendors and useVendor hooks, placeOrders with writeBatch, subscribeToMyOrders, OrderStatus, and the seed page.
### What I changed:- I kept my own sortOrder sorting and my category filter, and I moved the menu filter into the Firestore query with where(category == cat) instead of filtering in JavaScript.
### What I rejected:- I skipped the menu photo upload from B4 because the Spark plan has no Cloud Storage; I stored a photoUrl string in the item document in Week 7 instead.
### Why:- Because the free plan is enough for this app and the data is what the feature needs, not the upload.
### One thing the AI got wrong and how I fixed it:- It wrote doc(db, vendors, id, menu, itemId, item), which threw n.indexOf is not a function. The item must be the second argument of batch.set(), not part of the document path.

## Week 7-
### Tool(s):- DeepSeek V4.1 Flash through Hermes Agent
### What I asked for:- I asked it to write the Week 7 steps from the lab sheet (profiles and roles, vendor apply and approve, vendor dashboard, security rules), and I checked every step in the app and in the Firebase console.
### What I kept:- The lab sheet structure: users/{uid} with a role field, AuthProvider with profile and role plus two listeners, RoleRoute, the service functions, the batch approve, and the B5 rules.
### What I changed:- I skipped the B4 Cloud Storage upload because the Spark plan has no Storage, so photos are a URL saved in Firestore. I kept my Week 6 sortOrder sort and my category filter.
### What I rejected:- I did not keep roles in localStorage and I did not hide pages with CSS only. The protection stays in firestore.rules.
### Why:- Because hiding a button is not security. The Rules Playground shows a student update is denied even when it is called from the browser console.
### One thing the AI got wrong and how I fixed it:- It made the category field optional, so an item could be saved without one. I made category required in the dashboard form because my feature filters the menu by category.

## Week 8-
### Tool(s):- DeepSeek V4.1 Flash through Hermes Agent
### What I asked for:- I asked it to guide me through Lab 8 (memo, useCallback, useMemo, lazy loading, Vitest and React Testing Library, Firebase Hosting) and to check the Firebase console screenshots with me; I ran the tests and the deploy myself.
### What I kept:- The lab sheet structure: lazy pages for DashboardPage, AdminPage and SeedPage with Suspense in Layout, memo(MenuItemCard), useCallback for the cart functions, useMemo for the cart value and the filtered menu, validateCheckout in src/validation.js, filterByCategory in src/features.js, the four test files (11 tests), firebase.json with the rewrite and the firestore rules line.
### What I changed:- I used my own card text (Kek Tapak Kuda Matcha, RM 28.00) in the MenuItemCard test instead of the lab's Nasi Lemak example, and I kept my Week 6 Firestore query for the category filter while adding the same filter as a pure function for the test. The screenshots in docs/m2 are taken from my main repo project campuseats-2418711, not from the Week 5 starter I practised on.
### What I rejected:- I did not change firestore.rules in Week 8 and I did not touch the protected routes.
### Why:- Because the Week 8 step does not need a rule change, and the Rules Playground screenshots I took still match the rules at the tag.
### One thing the AI got wrong and how I fixed it:- When I created the users document for my vendor account, the document ID the AI read for me from a screenshot had the wrong characters (prGZrBUqoH9yRLffmOsSE0dOR2 instead of the real uid), so my vendor account still had no profile and /dashboard said the page is for vendor accounts. I deleted that document and set role: "vendor" on the user document the app created for the real uid.

## Week 9-
### Tool(s):- DeepSeek V4.1 Flash through Hermes Agent
### What I asked for:- I asked it to guide me through Lab 9 one step at a time (app shell, web app manifest, service worker, install button) and I pasted and saved every file myself; it checked each file after I saved it.
### What I kept:- The lab's structure: the four icons in public/icons, public/manifest.webmanifest (maskable icon + shortcuts), the hand-written public/sw.js (SHELL with the icons, install caches the hashed /assets/ read from index.html, activate deletes old caches, fetch skips /__/ and is network first for pages, cache first for the rest), src/registerSW.js (production build only), useInstallPrompt hook and the Install app button, the 600 px header media query, and the Cache-Control no-cache header for /sw.js in firebase.json.
### What I changed:- The manifest shortcut for my feature points to my own vendor page, /vendor/2418711-my-restaurant?cat=Kek%20Tapak%20Kuda, because my category filter lives on VendorPage and reads cat from useSearchParams; the lab's /?cat=Rice is the reference app. I used the CampusEats_Icons.zip icons instead of drawing my own.
### What I rejected:- I did not add the optional offline.html stretch task and I did not add manifest screenshots or 96x96 shortcut icons (Chrome shows only warnings about those).
### Why:- Because the lab only asks for the app shell offline in Week 9; offline data is Week 11.
### One thing the AI got wrong and how I fixed it:- It told me the vendor list would be empty after I stopped npm run preview. It still showed because only the preview server was off and the internet (Firestore) was still on; it checked that port 4173 was closed and explained. The shell offline still worked, which is what the lab asks

### Week 10-
### Tool(s):- DeepSeek V4.1 Flash through Hermes Agent
### What I asked for:- I asked it to guide me through Lab 10 step by step (vite-plugin-pwa, navigation fallback, runtime caching, the update prompt, the README Offline behaviour table and my Week 10 feature) and it checked every file after I saved it.
### What I kept:- The lab structure: vite.config.js with VitePWA (registerType prompt, manifest as JavaScript with the maskable icon and my Kek Tapak Kuda shortcut, globPatterns with webmanifest, navigateFallback and the denylist), the menu-images CacheFirst rule with expiration and cacheableResponse 0/200, ReloadPrompt with useRegisterSW (offlineReady, needRefresh, updateServiceWorker(true)), the .reload-prompt CSS, and the Offline behaviour table in README.
### What I changed:- I kept my Week 9 manifest content (maskable icon and my /vendor/2418711-my-restaurant?cat=Kek%20Tapak%20Kuda shortcut) inside the plugin config instead of the lab's single Orders shortcut. For my feature I drew four SVG category icons in public/category-icons and mapped them in CategoryFilter, with the active icon turned white by a CSS filter.
### What I rejected:- I did not add the optional Google Fonts runtime rules because my app uses no Google Fonts, and I did not use autoUpdate.
### Why:- Because the lab wants the user to agree first: a new deploy asks with Reload / Close instead of reloading the page while someone is filling the checkout form.
### One thing the AI got wrong and how I fixed it:- It told me the build would print "precache 18 entries", but the plugin printed 22. I opened dist/sw.js and counted: there are 18 unique URLs because the three manifest icons and manifest.webmanifest appear twice (my globPatterns matches them and the plugin also adds the manifest icons). Cache storage showed the right unique count, so I kept the lab's globPatterns and left the duplicates

### Week 11-
### Tool(s):- DeepSeek V4.1 Flash through Hermes Agent
### What I asked for:- I asked it to guide me through Lab 11 step by step (Firestore offline persistence, online status UI, orders and menu items offline, the OfflineBanner test, the README Offline checklist and my Week 11 feature) and it checked each file after I saved it.
### What I kept:- persistentLocalCache with persistentMultipleTabManager and initializeFirestore in src/firebase.js; useOnlineStatus with useSyncExternalStore; OfflineBanner under the header with the .offline-banner CSS; login, register and Google disabled offline with a message; the "Connect once to download the menus." message in HomePage; placeOrders returning batch.commit(); onSnapshot with includeMetadataChanges, pending from d.metadata.hasPendingWrites and fromCache from s.metadata.fromCache; the "Waiting to send" and "Saved copy from your last connection" notes; the "Saved on this device" note in MenuManager; OfflineBanner.test.jsx and the Offline checklist in README (all 13 tests pass).
### What I changed:- My Week 6 code has subscribeToMyOrders and subscribeToVendorOrders instead of the lab's subscribeWhere, so I added includeMetadataChanges, pending and fromCache inside my own subscribeToMyOrders. My MenuManager uses handleAdd and values, so the offline branch keeps that shape with addMenuItem(vendorId, item) and no null third argument from the Week 8 starter. My OrdersPage has no "Status updates appear here live." line, so the cache-note sits under the "Your orders" heading.
### What I rejected:- The optional Google Fonts runtime caching rules (my app uses no Google Fonts) and the optional "cancel an order that is still Waiting to send" stretch task. My menu photos are URLs, so there is nothing to upload offline; the lab explains file uploads need Cloud Storage on the Blaze plan.
### Why:- Because Firestore already keeps the queued writes in IndexedDB when persistence is on, and the page must not hang on await batch.commit() while offline. The banner, the notes and the disabled buttons tell the student what is saved and when it will be sent.
### One thing the AI got wrong and how I fixed it:- It gave me the CartPage change as three separate edits and I skipped the const online = useOnlineStatus() line, so if (!online) pointed at nothing. The check after I saved caught it (online only appeared in the if line and a comment) and I added the line with the other hooks. The lab gives that change as one block, which is less easy to miss.