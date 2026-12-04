# the origin. stores (Next.js)

```
npm install
npm run dev
```

- Store: http://localhost:3000
- Admin orders: http://localhost:3000/admin

Orders are saved in the browser's localStorage, so the admin page only shows
orders placed in the same browser on the same site.

- `components/`: page markup (`Storefront.jsx`, `AdminOrders.jsx`)
- `lib/`: page behaviour (`initStore.js`, `initAdmin.js`)
- `app/(store)/`, `app/(admin)/`: routes and styles, kept separate for each page
- `public/images/`: images
