import prisma from "../db/prisma.js";
import bcrypt from "bcrypt";

export async function getHome(req, res) {
  if (!req.user) {
    return res.render("index", {
      user: null,
      files: [],
      folders: [],
    });
  }

  const files = await prisma.file.findMany({
    where: {
      userId: req.user.id,
      folderId: null,
    },
  });

  const folders = await prisma.folder.findMany({
    where: {
      userId: req.user.id,
    },
  });

  res.render("index", { files, folders });
}

export async function getSignUp(req, res) {
  res.render("sign-up");
}

export async function postSignUp(req, res) {
  const { username, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      username,
      password: hashedPassword,
    },
  });

  res.redirect("/login");
}

export async function getLogin(req, res) {
  res.render("login");
}

export async function postLogout(req, res) {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    res.redirect("/");
  });
}
