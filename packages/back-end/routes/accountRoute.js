require("dotenv").config();
const express = require("express");
const accountRouter = express.Router();
//const authenticateToken = require("../utilities/authenticateJWT");
const { loginAdmin,
        checkAdminStatus,
        logout,
        home,
        signUp,
        login,
        loginGuest,
        details,
        authorDetails } = require("../controllers/accountController");

const { validateSignup, validateLogin} = require("../middlewares/validate")

accountRouter.post("/signup", validateSignup, signUp);
accountRouter.post("/login", validateLogin, login);
accountRouter.get("/login-guest", loginGuest);
accountRouter.post("/admin/login", validateLogin, loginAdmin);
accountRouter.get("/details", details);
accountRouter.get("/details/:authorId", authorDetails);
accountRouter.get("/details/:authorId/admin", checkAdminStatus);
//accountRouter.use(authenticateToken);
accountRouter.post("/logout", logout);

module.exports = {
  accountRouter
}
