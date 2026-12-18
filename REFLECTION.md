# Week 1 reflection
 
1. What is the difference between building a UI imperatively (plain DOM code) and 
declaratively (React)?
    Answer : Plain DOM code means we construct the coding manually. We do the EventListener and also change their state manually like ON and OFF using textContent function. React library are different because we construct the component by using the HTML tag where we can build the component based on the markup language and little bit JS like useState function for change the state component.
 
2. Why must a component name start with a capital letter?
    Answer : It is because it is easier for other developer to read it as a component. It is also for easier differentiate the between variable and component. Then, JSX will differentiate between native HTML elements and custom React components by using the capital letter.
 
3. What does a fragment <>...</> do, and why not just use a <div>?
    Answer : 
    Firstly, it will defined invalid HTML tag for further used. For example, <table> tag. Inside table tags, we cannot put <div></div> tag. If we construct a mini component that return <div> tag and we want to put inside the <table>, it will be invalid.
 
4. Name one benefit of splitting the UI into small components.
    Answer : Reusablity. After we created custom React component, we can using anytime in App.jsx without add anything besides the props.



# Week 6
1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.
    Answer : When I press Place order, CartPage calls handlePlaceOrder with the checkout values. That function awaits placeOrders(user, cart, details) from services/orders.js. Inside placeOrders, the cart lines are grouped by vendorId in a Map, so a cart with items from two shops becomes two orders. A writeBatch is created and for each vendor one new orders document is set with studentUid, studentName, mahallah, pickupTime, vendorId, vendorName, vendorOwnerUid, the items array, the total, status 'Received' and createdAt from serverTimestamp(). Then batch.commit() sends all of them together. Back in handlePlaceOrder, clearCart() empties the cart and navigate('/orders') moves to the Orders page. That page uses useMyOrders, which calls subscribeToMyOrders(user.uid) and listens with onSnapshot. The listener fires with the new document, the hook calls setOrders inside itself, and the list appears without a refresh. I never call setOrders myself because the listener is the single source of truth. If I also set the list by hand I would have two copies that can disagree.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?
    Answer : An order is one student's purchase, but it can contain items from more than one shop, so it does not belong inside a single vendor document. As a top-level collection I can query it two ways: where('studentUid', '==', myUid) for the student and where('vendorOwnerUid', '==', myUid) for the shop owner. Copying vendorName and each item's name and price keeps a record of what was bought at that moment. If the shop later changes a price or renames an item, the old order still shows the right name and the right amount that the student agreed to pay. If the order stored only ids, the Orders page would have to read the menu again and the historical price would be lost.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
    Answer : My feature is the category filter. The items live in vendors/{vendorId}/menu/{itemId} and each item document has a category field. The list of buttons comes from the categories array on the vendor document. The line that reads the data is: const q = category === 'All' ? menuRef : query(menuRef, where('category', '==', category)) inside subscribeToMenuByCategory in src/services/vendors.js. On the page, VendorPage picks the category with: const selectedCategory = searchParams.get('cat') ?? (user ? savedCategory : 'All'), so the URL comes first, then the saved choice for the signed-in user.

# Week 7
1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.
    Answer : This is the create rule for orders.
    allow create: if signedIn()
      && request.resource.data.studentUid == request.auth.uid
      && request.resource.data.status == 'Received'
      && request.resource.data.vendorOwnerUid == vendorOwner(request.resource.data.vendorId);
    signedIn() means only a logged-in user can create an order. studentUid == request.auth.uid means the order must be written in my own name, so nobody can create an order for someone else. status == 'Received' means a new order must start at the first step of the tracker, so a student cannot create an order that is already Ready. vendorOwnerUid == vendorOwner(vendorId) reads the vendor document and checks that the order is attached to the real owner of that shop, so the vendor dashboard query will find it. Anything that fails one of these conditions is rejected with permission-denied, and this happens on the server, not in the browser.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?
    Answer : users/{uid}: I can read and write my own document, an admin can read and write any, and role cannot be changed by the user himself because the update rule requires resource.data.role == request.resource.data.role. vendors/{vendorId}: anyone can read a stall whose approved is true, its owner can read it while it is pending, and only an admin or that owner can update it, and the owner may not change approved or ownerUid. vendors/{vendorId}/menu/{itemId}: everyone can read, only the shop owner or an admin can write. orders/{orderId}: the student who placed it, the owner of the shop and an admin can read it. Only the student can create one, only the shop owner can move the status, and only the student can change the pickup time or delete it while the status is Received.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?
    Answer : React runs in the student's browser, so the student controls that browser. The whole bundle, including the Firebase config, is downloaded to the machine, and anyone can open the DevTools console and call updateDoc on a menu item with the same SDK the app uses. Hiding a button only removes one way to call the code, not the ability. What actually stops it is the security rule that runs on Firestore when the request arrives: the menu rule only allows a write from the admin or from the account whose uid equals ownerUid on that vendor document. My Rules Playground test shows a student update on a menu item is denied even when the request is made directly. That is why the rules, not the UI, are the real protection.

# Week 8

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.
    Answer : I have 11 tests in four files, and npm run test:run shows all of them pass. src/__tests__/validation.test.js has 3 tests for validateCheckout: a complete order is accepted, every missing field is reported, and a pickup time of 23:15 returns an error containing "between". It would catch a checkout form that lets a student place an order with no mahallah or outside the 07:00-22:00 pickup hours. src/__tests__/MenuItemCard.test.jsx has 3 tests: the card shows the item name and the price as RM 28.00, clicking "Add to cart" calls onAdd with the item, and a sold-out item shows a disabled "Sold out" button. It would catch a price with the wrong decimals or a button that still adds an item that is sold out. src/__tests__/ProtectedRoute.test.jsx has 2 tests: a guest is sent to /login and a signed-in user sees the page; the useAuth hook is mocked with vi.mock so no real Firebase runs. It would catch a protected page like /orders that opens without logging in. src/__tests__/features.test.js has 3 tests for filterByCategory: one category returns only its items, "All" returns the whole menu, and an unknown category returns an empty list. It would catch my category filter showing items from another category.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.
    Answer : I added firebase.json with public: "dist", the rewrite { "source": "**", "destination": "/index.html" } and the firestore rules line, and .firebaserc with my project campuseats-2418711. Then I ran npm run build and firebase deploy --only hosting,firestore:rules (also as npm run deploy), which uploaded 9 files and released my firestore.rules. My live URL is https://campuseats-2418711.web.app. One problem I hit: my dist folder was still the old Week 7 build from 1 December, so the first deploy would have shown the app without the Week 8 changes. I ran npm run build again before firebase deploy, and the Hosting page showed the new release with bundle index-BR7BAjG5.js. I then opened /orders and /dashboard directly in a new tab and both loaded because of the rewrite, and I logged in with Google on the live site and the vendor dashboard showed my order.

3. One decision from Weeks 5–8 you would make differently now, and why.
    Answer : In Week 5 I saved the student's preferred category in localStorage under ce-category-<uid>. Now that I have a role field and a profile in users/{uid} (Week 7), I would store the preferred category on the user document in Firestore instead. The reason is that localStorage belongs to one browser only: the setting is lost when I change device or clear the browser, while the user document follows the account everywhere, and the rules that protect the profile can protect this field too. During the demo the saved choice would also be the same on my phone and on my laptop.
