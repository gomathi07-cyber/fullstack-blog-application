# BlogSpace – Full-Stack Blog Application

BlogSpace is a full-stack blogging application with user registration and sign-in, JWT cookie authentication, post management, search/filtering, a dashboard, and Cloudinary image uploads.


## Features

- Register and sign in using email and password.
- Hash passwords with `bcryptjs` before saving them.
- Issue a JWT in an HTTP-only `access_token` cookie after sign-in.
- Sign in using the Google sign-in client flow.
- Store user and post records in MongoDB using Mongoose.
- Create, list, search, filter, update, and delete blog posts.
- Upload post images to Cloudinary through the Express backend.
- Store the Cloudinary image URL in MongoDB with the post.
- Text editor for post content using `react-quill-new`.
- Client-side user state with Redux Toolkit and Redux Persist.
- Responsive UI using Tailwind CSS and Flowbite React.

## Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, JavaScript, React Router DOM |
| UI | Tailwind CSS 4, Flowbite React, React Icons |
| State management | Redux Toolkit, React Redux, Redux Persist |
| Text editor | `react-quill-new` |
| Google sign-in client | Firebase JavaScript SDK |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (`jsonwebtoken`), HTTP-only cookie |
| Password hashing | `bcryptjs` |
| Image upload | Multer memory storage, Cloudinary |
| Configuration | dotenv |

## Project structure

```text
fullstack-blog-application/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── App.jsx
│   │   └── firebase.js
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
└── server/
    ├── controllers/
    ├── models/
    ├── routes/
    ├── utils/
    ├── .env.example
    ├── index.js
    └── package.json
```

## Prerequisites

- Node.js and npm.
- A MongoDB database (local MongoDB or MongoDB Atlas).
- A Cloudinary account.
- A Firebase project if you want to use the Google sign-in flow.

## Setup and run locally

### 1. Clone the repository

```bash
git clone https://github.com/gomathi07-cyber/fullstack-blog-application.git
cd fullstack-blog-application
```

### 2. Configure and start the backend

```bash
cd server
npm install
```

Create a local `.env` file by copying `.env.example`:


### `server/.env.example`

```env
MONGODB="your-mongodb-connection-string"
PORT="3000"
JWT_SECRET="replace-with-a-long-random-secret"
CLOUDINARY_CLOUD_NAME="your-cloudinary-cloud-name"
CLOUDINARY_API_KEY="your-cloudinary-api-key"
CLOUDINARY_API_SECRET="your-cloudinary-api-secret"
```

### `client/.env.example`

```env
VITE_FIREBASE_API_KEY="your-firebase-web-api-key"
```


## Database setup

1. Create a MongoDB database using MongoDB Atlas or a local MongoDB server.
2. Copy the MongoDB connection string into `server/.env` as `MONGODB`.
3. Mongoose creates the `users` and `posts` collections when documents are first saved.
4. Start the backend and register a user through the application's Sign Up page.

The current post creation, update, delete, and image-upload endpoints require a user whose `isAdmin` field is `true`; a newly registered user defaults to `isAdmin: false`.

## Running the application

Run the backend and frontend in separate terminals:

| Application | Command (from its folder) | Local address |
|---|---|---|
| Backend | `npm run start` inside `server/` | `http://localhost:3000` |
| Frontend | `npm run dev` inside `client/` | Vite prints the address, normally `http://localhost:5173` |

The Vite development server proxies requests beginning with `/api` to `http://localhost:3000` as configured in `client/vite.config.js`.

## Frontend routes

The current `client/src/App.jsx` defines these routes:

| Path | Page | Access in current frontend |
|---|---|---|
| `/signin` | Sign In | Public |
| `/signup` | Sign Up | Public |
| `/` | Home | `PrivateRoute` – signed-in user |
| `/dashboard` | Dashboard | `PrivateRoute` – signed-in user |
| `/post/:postSlug` | Post details | `PrivateRoute` – signed-in user |
| `/search` | Search | `PrivateRoute` – signed-in user |
| `/about` | About | `PrivateRoute` – signed-in user |
| `/create-post` | Create post | `OnlyAdminPrivateRoute` – admin |
| `/update-post/:postId` | Update post | `OnlyAdminPrivateRoute` – admin |

`PrivateRoute` checks whether `state.user.currentUser` exists in Redux. `OnlyAdminPrivateRoute` also checks `currentUser.isAdmin`. These are frontend navigation guards; the backend must independently enforce authorization.

## REST API documentation

All endpoints are mounted under `/api`. Protected endpoints use the `access_token` cookie. The `verifyToken` middleware reads the cookie, verifies the JWT using `JWT_SECRET`, and sets the decoded payload on `req.user`.

### Authentication – `/api/auth`

| Method | Path | Authentication | Request body | Success response |
|---|---|---|---|---|
| `POST` | `/api/auth/signup` | Public | `{ "username": "sampleuser", "email": "sample@example.com", "password": "password123" }` | `200 OK` – `"Signup successful"` |
| `POST` | `/api/auth/signin` | Public | `{ "email": "sample@example.com", "password": "password123" }` | `200 OK` – user object without password; sets `access_token` cookie |
| `POST` | `/api/auth/google` | Public | `{ "email": "sample@example.com", "name": "Sample User", "googlePhotoUrl": "https://..." }` | `200 OK` – user object without password; sets `access_token` cookie |

Example sign-in response body (illustrative):

```json
{
  "_id": "USER_ID",
  "username": "sampleuser",
  "email": "sample@example.com",
  "profilePicture": "https://example.com/avatar.png",
  "isAdmin": false
}
```

### User – `/api/user`

| Method | Path | Authentication | Request body | Success response |
|---|---|---|---|---|
| `GET` | `/api/user/test` | Public | None | `200 OK` – `{ "message": "API is working!" }` |
| `PUT` | `/api/user/update/:userId` | JWT; URL user ID must match token user ID | Any supplied fields from `username`, `email`, `profilePicture`, `password` | `200 OK` – updated user object without password |
| `POST` | `/api/user/signout` | No token middleware | None | `200 OK` – `"User has been signed out"`; clears cookie |
| `DELETE` | `/api/user/delete/:userId` | JWT; URL user ID must match token user ID | None | `200 OK` – `"User has been deleted"` |

Example update body:

```json
{
  "username": "updateduser",
  "email": "updated@example.com",
  "profilePicture": "https://example.com/profile.png"
}
```

If `password` is included in the update body, the controller hashes it with `bcryptjs` before saving.

### Posts – `/api/post`

| Method | Path | Authentication | Request body / query | Success response |
|---|---|---|---|---|
| `POST` | `/api/post/create` | JWT + `isAdmin: true` | JSON: `title`, `content`, optional `category`, optional `image` URL | `201 Created` – saved post document |
| `GET` | `/api/post/getposts` | Public API | Query parameters described below | `200 OK` – `{ posts, totalPosts, lastMonthPosts }` |
| `PUT` | `/api/post/updatepost/:postId/:userId` | JWT + `isAdmin: true` + token user ID must equal URL `userId` | JSON: `title`, `content`, `category`, `image` | `200 OK` – updated post document |
| `DELETE` | `/api/post/deletepost/:postId/:userId` | JWT + `isAdmin: true` + token user ID must equal URL `userId` | None | `200 OK` – `"The post has been deleted"` |
| `POST` | `/api/post/upload-image` | JWT + `isAdmin: true` | `multipart/form-data`, field name `image` | `200 OK` – `{ imageUrl, publicId }` |

Example create-post body:

```json
{
  "title": "Getting Started with React",
  "content": "<p>This is the post content.</p>",
  "category": "reactjs",
  "image": "https://res.cloudinary.com/your-cloud/image/upload/blog-posts/example.jpg"
}
```

The create controller generates the `slug` and sets `userId` from the authenticated JWT (`req.user.id`). The client should not be treated as the source of truth for the author ID.

Example created-post response (illustrative; MongoDB generates `_id` and timestamps):

```json
{
  "_id": "POST_ID",
  "userId": "USER_ID",
  "title": "Getting Started with React",
  "content": "<p>This is the post content.</p>",
  "category": "reactjs",
  "image": "https://res.cloudinary.com/your-cloud/image/upload/blog-posts/example.jpg",
  "slug": "getting-started-with-react",
  "createdAt": "2026-01-01T10:00:00.000Z",
  "updatedAt": "2026-01-01T10:00:00.000Z"
}
```


#### Image upload request

Send a `multipart/form-data` request with the file field named `image`. The backend uses Multer memory storage with a 5 MB file-size limit, then streams the buffer to Cloudinary.

Example response:

```json
{
  "imageUrl": "https://res.cloudinary.com/your-cloud/image/upload/blog-posts/example.jpg",
  "publicId": "blog-posts/example"
}
```

The frontend places `imageUrl` into the post form data. When the post is created or updated, MongoDB stores that URL in the post document. The image binary is stored in Cloudinary, not MongoDB.

## Data models

### User

Defined in `server/models/user.model.js`.

| Field | Type / rule |
|---|---|
| `username` | String, required, unique |
| `email` | String, required, unique |
| `password` | String, required; controller stores a bcrypt hash |
| `profilePicture` | String; default avatar URL |
| `isAdmin` | Boolean; defaults to `false` |
| `createdAt`, `updatedAt` | Added by Mongoose timestamps |

### Post

Defined in `server/models/post.model.js`.

| Field | Type / rule |
|---|---|
| `userId` | String, required; assigned from authenticated user during creation |
| `title` | String, required, unique |
| `content` | String, required |
| `image` | String; default image URL |
| `category` | String; defaults to `uncategorized` |
| `slug` | String, required, unique; generated from title |
| `createdAt`, `updatedAt` | Added by Mongoose timestamps |

The creator relationship is represented by `userId`.
