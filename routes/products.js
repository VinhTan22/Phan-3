const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { isAuth } = require("../middleware/auth");

// Web routes
router.get("/", isAuth, productController.index);
router.get("/new", isAuth, productController.newForm);
router.post("/new", isAuth, productController.create);
router.get("/:id/edit", isAuth, productController.editForm);
router.post("/:id/edit", isAuth, productController.update);
router.get("/:id/delete", isAuth, productController.delete);

// API routes
router.get("/api", productController.apiList);
router.post("/api", productController.apiCreate);
router.put("/api/:id", productController.apiUpdate);
router.delete("/api/:id", productController.apiDelete);

module.exports = router;
