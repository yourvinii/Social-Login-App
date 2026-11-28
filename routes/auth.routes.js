import { Router } from "express";
import passport from "passport";

const authRouter = Router();

authRouter.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);


authRouter.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
  }),
  (req, res) => {
    console.log("Google login successful!");
    console.log(req.user);

    res.json({
      success: true,
      message: "Google authentication successful",
      user: req.user,
    });
  }
);

export default authRouter;