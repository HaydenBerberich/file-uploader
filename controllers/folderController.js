import prisma from "../db/prisma.js";

export async function getNew(req, res) {
  res.render("new-folder");
}

export async function postNew(req, res) {
  await prisma.folder.create({
    data: {
      name: req.body.name,
      userId: req.user.id,
    },
  });

  await res.redirect("/");
}

export async function getEdit(req, res) {
  const folder = await prisma.folder.findUnique({
    where: {
      id: Number(req.params.id),
    },
  });

  res.render("edit-folder", { folder });
}

export async function postEdit(req, res) {
  await prisma.folder.update({
    where: {
      id: Number(req.params.id),
    },
    data: {
      name: req.body.name,
    },
  });

  res.redirect("/");
}

export async function postDelete(req, res) {
  await prisma.folder.delete({
    where: {
      id: Number(req.params.id),
    },
  });

  res.redirect("/");
}

export async function getId(req, res) {
  const folder = await prisma.folder.findUnique({
    where: {
      id: Number(req.params.id),
    },
    include: {
      files: true,
    },
  });

  res.render("folder", { folder });
}
