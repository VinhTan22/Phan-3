const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Form (render view)
router.get("/register", authController.getRegister);
router.get("/login", authController.getLogin);
router.get("/forgot", authController.getForgot);

// Action (xử lý submit form)
router.post("/register", authController.postRegister);
router.post("/login", authController.postLogin);
router.post("/forgot", authController.postForgot);

// Đăng xuất
router.get("/logout", authController.logout);

// API: lấy thông tin user hiện tại
router.get("/profile", authController.profile);

module.exports = router;
