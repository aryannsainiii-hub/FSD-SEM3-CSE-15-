# FSD MongoDB Assessment — Product, Cart and Order API

A small REST API built with Node.js, Express and MongoDB/Mongoose for the practical assessment.

## Included modules

1. **Product Management** — create, list, view, update and delete products.
2. **Shopping Cart Management** — add an item, view a user's cart, change quantity and remove an item.
3. **Order Management** — place an order, list orders, view one order and update its status.
4. **API quality** — centralized error handling, input validation, appropriate HTTP status codes, route/controller/model separation and basic automated tests.

## Requirements

- Node.js 18 or later
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Postman (recommended for testing)

## Run the project

1. Open this folder in VS Code.
2. Open a terminal in this folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file by copying `.env.example`. On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

5. Make sure MongoDB is running. The default connection is:

   ```text
   mongodb://127.0.0.1:27017/fsd_assessment
   ```

   If using Atlas, replace `MONGODB_URI` in `.env` with your own connection string.

6. Start the server:

   ```bash
   npm run dev
   ```

7. Open `http://localhost:5000` in a browser. The API information should appear.

## API endpoints

### Product Management

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/products` | Add a product |
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve product by ID |
| PUT | `/api/products/:id` | Update product details |
| DELETE | `/api/products/:id` | Delete a product |

Example POST body:

```json
{
  "productName": "Wireless Mouse",
  "category": "Accessories",
  "price": 599,
  "stock": 20,
  "description": "Wireless optical mouse with USB receiver"
}
```

Rules: price must be greater than zero; stock cannot be negative and must be a whole number.

### Shopping Cart Management

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/cart` | Add a product to a cart |
| GET | `/api/cart/:userName` | Retrieve a user's cart |
| PUT | `/api/cart/:id` | Update cart item quantity |
| DELETE | `/api/cart/:id` | Remove an item from cart |

Example POST body:

```json
{
  "userName": "Aman",
  "productId": "PASTE_PRODUCT_ID_HERE",
  "quantity": 2
}
```

The product must exist, quantity must be greater than zero, and the requested quantity cannot exceed available stock. Cart items store a MongoDB ObjectId reference to the Product document.

### Order Management

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/orders` | Place a new order |
| GET | `/api/orders` | Retrieve all orders |
| GET | `/api/orders/:id` | Retrieve an order by ID |
| PUT | `/api/orders/:id/status` | Update order status |

Example POST body:

```json
{
  "userName": "Aman",
  "products": [
    {
      "productId": "PASTE_PRODUCT_ID_HERE",
      "quantity": 2
    }
  ]
}
```

The server reads the current product price from MongoDB and calculates `totalAmount` as price × quantity. It checks product availability before creating the order, saves the order with status `Placed`, then reduces stock. The cart entries for the ordered products are removed.

Example status update:

```json
{
  "orderStatus": "Shipped"
}
```

The supported status flow is `Placed` → `Shipped` → `Delivered`.

## Postman testing sequence

Use `http://localhost:5000` as the base URL.

1. POST `/api/products` with the product example. Copy the returned `_id`.
2. GET `/api/products` and confirm the product appears.
3. GET `/api/products/PRODUCT_ID` to retrieve one product.
4. POST `/api/cart` using the copied product ID.
5. GET `/api/cart/Aman` to view the cart.
6. PUT `/api/cart/CART_ITEM_ID` with `{ "quantity": 3 }`.
7. POST `/api/orders` using the product ID and quantity. Copy the returned order `_id`.
8. GET `/api/orders` and GET `/api/orders/ORDER_ID`.
9. PUT `/api/orders/ORDER_ID/status` with `{ "orderStatus": "Shipped" }`, then update it to `Delivered`.
10. GET `/api/products/PRODUCT_ID` and confirm stock has reduced.
11. Try invalid values (price 0, negative stock, quantity 0, invalid ID and missing route) and confirm the API returns an error response.

## Run automated tests

```bash
npm test
```

The included tests check the root route, health route and 404 handling. Database-dependent CRUD flows should additionally be tested in Postman against your running MongoDB instance.

## Project structure

```text
FSD_MongoDB_Assessment/
├── src/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/errorMiddleware.js
│   ├── models/
│   ├── routes/
│   └── app.js
├── tests/api.test.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## GitHub submission

The assessment sheet specifies a separate repository named:

`FSD-MT2_Section_UniversityRollNo`

Replace `Section` and `UniversityRollNo` with your actual details.

From this project folder:

```bash
git init
git add .
git commit -m "Initial setup with Express server and MongoDB connection"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

The sheet asks for two commits:
- **Commit 1 (around 50 minutes):** initial working implementation, Express server, MongoDB connection, Product model and Product APIs; include other modules if already completed.
- **Commit 2 (at the end):** final Cart and Order APIs, validation, error handling and completed functionality.

After finishing the remaining work, use:

```bash
git add .
git commit -m "Complete cart and order APIs with validation"
git push
```

Do not upload `.env` or `node_modules`. The `.gitignore` file excludes them.

## Notes

- Use your own MongoDB connection string; do not share database passwords in the repository.
- Keep the terminal running while testing requests.
- Use the actual `_id` values returned by MongoDB in later requests.
- This is a learning/practical implementation. For a production payment/order system, stock updates should use a MongoDB transaction or conditional atomic stock updates to protect against simultaneous orders.
