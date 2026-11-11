const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

router
  .route("/signup")
  .get(userController.renderSignupForm)
  .post(wrapAsync(userController.signup));

// router.get("/signup", userController.renderSignupForm);
// router.post("/signup", wrapAsync(userController.signup));

// router.get("/login", userController.renderLoginForm);

// router.post(
//   "/login",
//   saveRedirectUrl,
//   passport.authenticate("local", {
//     failureRedirect: "/login",
//     failureFlash: true,
//   }),
//   async (req, res) => {
//     req.flash("success", "Welcome back to Wanderlust!");
//     // res.redirect("/listings");
//     // here the url is sending me to listing when i click on the add listing when i am not login so what i
//     // want is after login it should redirect to me where i was when i clicked so for that we do this
//     // res.redirect(req.session.redirectUrl);
//     // res.redirect(req.locals.redirectUrl);
//     // why local taken here not session because in the passport the feature that it refersh the sessoion when the login happens so if
//     // if i didn't get anything it will mark as undifined so
//     res.redirect(res.locals.redirectUrl || "/listings");
//   },
// );

// router.post(
//   "/login",
//   saveRedirectUrl,
//   passport.authenticate("local", {
//     failureRedirect: "/login",
//     failureFlash: true,
//   }),
//   userController.login,
// );

router
  .route("/login")
  .get( userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login,
  );

router.get("/logout", userController.logout);

module.exports = router;
