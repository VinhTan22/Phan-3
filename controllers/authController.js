const User = require("../models/user");
const bcrypt = require("bcryptjs");

// ----------- Hiển thị form (render view) -----------
exports.getRegister = (req, res) => {
  res.render("auth/register", { error: null });
};

exports.getLogin = (req, res) => {
  res.render("auth/login", { error: null, msg: null });
};

exports.getForgot = (req, res) => {
  res.render("auth/forgot", { error: null });
};

// ----------- Xử lý đăng ký -----------
exports.postRegister = async (req, res) => {
  try {
    const { username, password } = req.body;
    let user = await User.findOne({ username });
    if (user) return res.render("auth/register", { error: "Tài khoản đã tồn tại" });

    const hashedPw = await bcrypt.hash(password, 10);

    user = new User({ username, password: hashedPw });
    await user.save();

    res.redirect("/auth/login");
  } catch (err) {
    res.render("auth/register", { error: "Có lỗi xảy ra" });
  }
};

// ----------- Xử lý đăng nhập -----------
exports.postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
      return res.render("auth/login", { error: "Sai tài khoản hoặc mật khẩu", msg: null });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.render("auth/login", { error: "Sai tài khoản hoặc mật khẩu", msg: null });
    }

    req.session.userId = user._id;
    req.session.username = user.username;

    res.redirect("/");
  } catch (err) {
    res.render("auth/login", { error: "Có lỗi xảy ra", msg: null });
  }
};

// ----------- Xử lý quên mật khẩu -----------
exports.postForgot = async (req, res) => {
  try {
    const { username } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.render("auth/forgot", { error: "Không tìm thấy tài khoản" });

    const newPassword = "123456";
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.render("auth/login", { error: null, msg: "Mật khẩu đã reset thành 123456" });
  } catch (err) {
    res.render("auth/forgot", { error: "Có lỗi xảy ra" });
  }
};

// ----------- Đăng xuất -----------
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Lỗi khi hủy session:", err);
      return res.render("auth/login", { error: "Không thể đăng xuất", msg: null });
    }
    res.clearCookie("connect.sid");
    res.redirect("/auth/login");
  });
};

// ----------- Lấy thông tin user (API JSON) -----------
exports.profile = (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Chưa đăng nhập" });
  }
  res.json({ user: { id: req.session.userId, username: req.session.username } });
};
