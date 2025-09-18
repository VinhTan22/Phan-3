const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController");
const { isAuth } = require("../middleware/auth");

// Web routes (bảo vệ bằng isAuth)
router.get("/", isAuth, supplierController.index);
router.get("/new", isAuth, supplierController.newForm);
router.post("/new", isAuth, supplierController.create);
router.get("/:id/edit", isAuth, supplierController.editForm);
router.post("/:id/edit", isAuth, supplierController.update);
router.get("/:id/delete", isAuth, supplierController.delete);

// API routes
router.get("/api", supplierController.apiList);
router.post("/api", supplierController.apiCreate);
router.put("/api/:id", supplierController.apiUpdate);
router.delete("/api/:id", supplierController.apiDelete);

module.exports = router;
