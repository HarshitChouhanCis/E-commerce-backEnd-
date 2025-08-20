//1 User APIs

// Base URL: /api/users
// POST /register → Register new user
// {
//   "name": "Harshit",
//   "email": "harshit@example.com",
//   "password": "123456",
//   "phone": "9999999999",
//   "address": [{
//     "street": "MG Road",
//     "city": "Indore",
//     "state": "MP",
//     "zip": "452001",
//     "country": "India"
//   }]
// }


// POST /login → Login user
// {
//   "email": "harshit@example.com",
//   "password": "123456"
// }
// GET /profile/:id → Get user profile by ID

// --------------------------------------------------------------------

//2 Category APIs

// Base URL: /api/categories

// POST / → Create category

// { "name": "Electronics" }


// GET / → List all categories

// PUT /:id → Update category

// DELETE /:id → Delete category

// -------------------------------------------------

//3 Product APIs

// Base URL: /api/products

// POST / → Create product

// {
//   "name": "iPhone 15",
//   "description": "Latest Apple phone",
//   "price": 120000,
//   "categoryId": "64f5b0e1c2e8a3b123456789",
//   "brand": "Apple",
//   "stock": 10,
//   "images": ["iphone15.png"]
// }


// GET / → Get all products

// GET /:id → Get single product by ID

// PUT /:id → Update product

// DELETE /:id → Delete product

// --------------------------------------------
//4 Cart APIs

// Base URL: /api/cart

// POST /add → Add item to cart

// {
//   "userId": "64f5b0e1c2e8a3b123456789",
//   "productId": "64f5b0e1c2e8a3b987654321",
//   "quantity": 2
// }


// GET /:userId → Get user cart

// DELETE /:userId/remove/:productId → Remove item from cart


// ---------------------------------------------------------------
// 5️⃣ Order APIs

// Base URL: /api/orders

// POST / → Place new order

// {
//   "userId": "64f5b0e1c2e8a3b123456789",
//   "items": [
//     { "productId": "64f5b0e1c2e8a3b987654321", "quantity": 2, "price": 120000 }
//   ],
//   "totalAmount": 240000,
//   "shippingAddress": {
//     "street": "MG Road",
//     "city": "Indore",
//     "state": "MP",
//     "zip": "452001",
//     "country": "India"
//   }
// }


// GET /:userId → Get user orders

// PUT /:id/status → Update order status

// { "orderStatus": "shipped" }

// --------------------------------------------
// 6️⃣ Payment APIs

// Base URL: /api/payments

// POST / → Record payment

// {
//   "orderId": "64f5b0e1c2e8a3b112233445",
//   "userId": "64f5b0e1c2e8a3b123456789",
//   "paymentMethod": "stripe",
//   "amount": 240000,
//   "status": "success",
//   "transactionId": "txn_123456"
// }


// GET /:orderId → Get payment for order


// ---------------------------------------------------
// 7️⃣ Review APIs

// Base URL: /api/reviews

// POST / → Add review

// {
//   "productId": "64f5b0e1c2e8a3b987654321",
//   "userId": "64f5b0e1c2e8a3b123456789",
//   "rating": 5,
//   "comment": "Awesome product!"
// }


// GET /product/:productId → Get reviews for a product

// -----------------------------------------------
// 8️⃣ Wishlist APIs

// Base URL: /api/wishlist

// POST /add → Add product to wishlist

// {
//   "userId": "64f5b0e1c2e8a3b123456789",
//   "productId": "64f5b0e1c2e8a3b987654321"
// }


// GET /:userId → Get user wishlist

// DELETE /:userId/remove/:productId → Remove product from wishlist