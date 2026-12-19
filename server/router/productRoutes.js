import express from "express";

import {
  createProduct,
  fetchAllProducts,
  updateProduct,
//   deleteProduct,
//   fetchSingleProduct,
//   postProductReview,
//   deleteReview,
//   fetchAIFilteredProducts,
} from "../controllers/productController.js";

import {
  authorizedRoles,
  isAuthenticated,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

// ==========================================
// ADMIN ROUTES
// ==========================================

// Create a new product (Admin only)
router.post(
  "/admin/create",
  isAuthenticated,
  authorizedRoles("Admin"),
  createProduct
);

// Update an existing product (Admin only)
router.put(
  "/admin/update/:productId",
  isAuthenticated,
  authorizedRoles("Admin"),
  updateProduct
);

// // Delete a product (Admin only)
// router.delete(
//   "/admin/delete/:productId",
//   isAuthenticated,
//   authorizedRoles("Admin"),
//   deleteProduct
// );

// // ==========================================
// // PRODUCT ROUTES
// // ==========================================

// Get all products
router.get("/", fetchAllProducts);

// // Get a single product by ID
// router.get("/singleProduct/:productId", fetchSingleProduct);

// // ==========================================
// // PRODUCT REVIEW ROUTES
// // ==========================================

// // Post a product review (Authenticated users)
// router.put(
//   "/post-new/review/:productId",
//   isAuthenticated,
//   postProductReview
// );

// // Delete a product review (Authenticated users)
// router.delete(
//   "/delete/review/:productId",
//   isAuthenticated,
//   deleteReview
// );

// // ==========================================
// // AI PRODUCT SEARCH ROUTE
// // ==========================================

// // Search products using AI (Authenticated users)
// router.post(
//   "/ai-search",
//   isAuthenticated,
//   fetchAIFilteredProducts
// );

export default router;
