import { Router } from "express";
import passport from "../config/passport.js";
import {
  getHome,
  getSignUp,
  postSignUp,
  getLogin,
  postLogout,
} from "../controllers/indexController.js";

const indexRouter = Router();

indexRouter.get("/", getHome);

indexRouter.get("/sign-up", getSignUp);
indexRouter.post("/sign-up", postSignUp);

indexRouter.get("/login", getLogin);
indexRouter.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
  }),
);

indexRouter.post("/logout", postLogout);

export default indexRouter;
