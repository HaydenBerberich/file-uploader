import prisma from "../db/prisma.js";
import { uploadToCloudinary } from "../utils/cloudinaryUpload.js";

export async function getNew(req, res) {
  res.render("new-file");
}

export async function postNew(req, res) {
  const { originalname, size, buffer } = req.file;
  const userId = req.user.id;

  const result = await uploadToCloudinary(buffer);

  await prisma.file.create({
    data: {
      name: originalname,
      size,
      userId,
      url: result.secure_url,
    },
  });

  res.redirect("/");
}

export async function getId(req, res) {
  const file = await prisma.file.findUnique({
    where: {
      id: Number(req.params.id),
    },
  });

  res.render("file-data", { file });
}

export async function getDownload(req, res) {
  const file = await prisma.file.findUnique({
    where: {
      id: Number(req.params.id),
    },
  });

  res.redirect(file.url);
}

export async function getNewFolder(req, res) {
  const folderId = req.params.folderId;

  console.log(folderId);

  res.render("new-file-to-folder", { folderId });
}

export async function postNewFolder(req, res) {
  const { originalname, size, buffer } = req.file;
  const userId = req.user.id;
  const folderId = Number(req.params.folderId);

  const result = await uploadToCloudinary(buffer);

  await prisma.file.create({
    data: {
      name: originalname,
      size,
      userId,
      url: result.secure_url,
      folderId,
    },
  });

  res.redirect(`/folder/${folderId}`);
}
