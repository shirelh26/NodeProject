const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const adminAuth = require("../middlewares/adminAuth"); 


router.get("/products", productController.getAllProducts);
router.get("/add", adminAuth, productController.getAddProductPage);
router.post("/add", adminAuth, productController.addProduct);
router.get("/cart", productController.getCartPage);
router.post("/purchase/:id", productController.purchaseProduct);
router.get("/edit/:id", adminAuth, productController.getEditPage);
router.put("/update/:id", adminAuth, productController.updateProduct);
router.delete("/delete/:id", adminAuth, productController.deleteProduct);
router.get("/checkout", productController.getCheckoutPage);
router.post("/process-payment", productController.processPayment);
router.post("/process-payment", productController.processPayment);

module.exports = router;