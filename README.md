# File Uploader

A file management application built with **Node.js**, **Express**, **EJS**, and **PostgreSQL**. Users can create an account, sign in, upload files, and organize their uploads into folders. Files are stored in Cloudinary, while user accounts, folder information, file metadata, and sessions are managed with Prisma and PostgreSQL.

## Features

- User registration and login with Passport.js local authentication.
- Password hashing with bcrypt.
- Persistent login sessions stored in PostgreSQL with Prisma Session Store.
- Upload files up to **10 MB**.
- Cloudinary file storage.
- View uploaded file details and download files.
- Create, rename, and delete folders.
- Upload files directly into a folder.
- User-specific file and folder listings.

## Tech Stack

- **Backend:** Node.js, Express 5
- **Templating:** EJS
- **Database / ORM:** PostgreSQL, Prisma ORM 7
- **Authentication:** Passport.js, passport-local, express-session, bcrypt
- **File uploads:** Multer
- **File storage:** Cloudinary

## Getting Started

### Prerequisites

Make sure you have the following:

- Node.js and npm
- A PostgreSQL database
- A Cloudinary account

### 1. Clone the repository

```bash
git clone https://github.com/HaydenBerberich/file-uploader.git
cd file-uploader
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your_postgresql_connection_string"
DIRECT_URL="your_direct_postgresql_connection_string"
SESSION_SECRET="your_session_secret"

CLOUDINARY_CLOUD_NAME="your_cloudinary_cloud_name"
CLOUDINARY_API_KEY="your_cloudinary_api_key"
CLOUDINARY_API_SECRET="your_cloudinary_api_secret"
```

- `DATABASE_URL` is used by the Prisma PostgreSQL adapter at runtime.
- `DIRECT_URL` is used by the Prisma CLI through the Prisma configuration.
- `SESSION_SECRET` is used to sign the Express session cookie.
- The Cloudinary variables are used to authenticate file uploads.

Use your database provider's appropriate connection strings. Keep the `.env` file private; do not commit credentials.

### 4. Set up the database

Generate the Prisma Client and apply the project's migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

If the project has no migrations yet, create the initial migration:

```bash
npx prisma migrate dev --name init
```

### 5. Start the application

```bash
npm start
```

The application runs on port `3000` by default. If a `PORT` environment variable is provided, the application uses that port instead.

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
.
├── app.js
├── config/
│   ├── cloudinary.js
│   └── passport.js
├── controllers/
│   ├── fileController.js
│   ├── folderController.js
│   ├── indexController.js
│   └── middlewareController.js
├── db/
│   └── prisma.js
├── prisma/
│   └── schema.prisma
├── routes/
│   ├── fileRouter.js
│   ├── folderRouter.js
│   └── indexRouter.js
├── utils/
│   └── cloudinaryUpload.js
├── views/
└── package.json
```

## How File Uploads Work

1. Multer receives the uploaded file in memory and enforces the 10 MB size limit.
2. The file buffer is sent to Cloudinary.
3. The application stores the original filename, file size, Cloudinary URL, owner, and optional folder association in PostgreSQL through Prisma.
4. The application redirects the user to the file list or the folder containing the upload.

## Notes

- Upload, file, and folder routes require authentication.
- Files are stored in Cloudinary rather than on the application server.
- The database stores file metadata and the Cloudinary URL.
- Configure your PostgreSQL and Cloudinary credentials before starting the application.
