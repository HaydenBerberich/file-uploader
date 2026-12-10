import { Router } from "express";
import { isAuthenticated } from "../controllers/middlewareController.js";
import {
  getNew,
  postNew,
  getEdit,
  postEdit,
  postDelete,
  getId,
} from "../controllers/folderController.js";

const folderRouter = Router();

folderRouter.get("/new", isAuthenticated, getNew);
folderRouter.post("/new", isAuthenticated, postNew);

folderRouter.get("/edit/:id", isAuthenticated, getEdit);
folderRouter.post("/edit/:id", isAuthenticated, postEdit);

folderRouter.post("/delete/:id", isAuthenticated, postDelete);

folderRouter.get("/:id", isAuthenticated, getId);

export default folderRouter;
