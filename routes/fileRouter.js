import { Router } from "express";
import {
  isAuthenticated,
  upload,
} from "../controllers/middlewareController.js";
import {
  getNew,
  postNew,
  getId,
  getDownload,
  getNewFolder,
  postNewFolder,
} from "../controllers/fileController.js";

const fileRouter = Router();

fileRouter.get("/new", isAuthenticated, getNew);
fileRouter.post("/new", isAuthenticated, upload.single("file"), postNew);

fileRouter.get("/new/:folderId", isAuthenticated, getNewFolder);
fileRouter.post(
  "/new/:folderId",
  isAuthenticated,
  upload.single("file"),
  postNewFolder,
);

fileRouter.get("/:id", isAuthenticated, getId);

fileRouter.get("/:id/download", isAuthenticated, getDownload);

export default fileRouter;
