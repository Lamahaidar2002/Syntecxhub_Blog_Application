
# BlogSpace — MERN Stack Blog Application

BlogSpace is a responsive full-stack blogging application developed as part of my Web Development Internship at SYNTECXHUB.

The application allows users to register, log in, create formatted blog posts, upload cover images, and manage their own published content.

## Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Create, read, update, and delete blog posts
- Author-based authorization
- Rich text editor with TipTap
- Bold, italic, strikethrough, headings, lists, and quotes
- Undo and redo functionality
- Cover image uploads
- JPEG, PNG, and WebP image support
- Maximum image size of 5 MB
- Responsive desktop and mobile interface
- Accessible form labels
- Input validation and error handling
- HTML sanitization

## Technologies Used

### Frontend

- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- TipTap
- DOMPurify

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Multer
- file-type
- sanitize-html

### Cloud Services

- MongoDB Atlas — Database hosting
- Supabase Storage — Cover image storage
- Render — Backend deployment
- StackBlitz — Development environment
- GitHub — Version control

## Application Architecture

React Frontend
    |
    | REST API / HTTP Requests
    |
Node.js + Express Backend
    |
    |-- MongoDB Atlas
    |-- Supabase Storage
    |-- JWT Authentication

## Project Structure

```text
Syntecxhub_Blog_Application/
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   └── upload.js
│   ├── supabase.js
│   └── index.js
├── src/
│   ├── assets/
│   ├── components/
│   │   └── RichTextEditor.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── CreatePost.jsx
│   │   └── EditPost.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Authenticate a user |
| GET | /api/auth/me | Retrieve authenticated user |

### Blog Posts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/posts | Retrieve all posts |
| GET | /api/posts/:id | Retrieve a single post |
| POST | /api/posts | Create a post |
| PUT | /api/posts/:id | Update an owned post |
| DELETE | /api/posts/:id | Delete an owned post |

### Image Upload

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/upload | Upload a cover image |

Protected endpoints require a valid JWT.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Lamahaidar2002/Syntecxhub_Blog_Application.git
cd Syntecxhub_Blog_Application
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Configure a public Supabase Storage bucket named `blog-images` with a 5 MB file size limit and the supported image MIME types.

Never commit actual environment variables or secret keys to GitHub.

### 4. Start the backend

```bash
node server/index.js
```

The frontend currently uses the deployed Render API. To use a local backend, update the frontend API URLs to `http://localhost:5000`.

### 5. Start the frontend

Open another terminal and run:

```bash
npm run dev
```

### 6. Build for production

```bash
npm run build
```

## Backend Deployment

The backend is hosted on Render:

https://blogspace-api-db7u.onrender.com

The free hosting instance may require additional time to respond after a period of inactivity.

## Testing and Validation

The following functionality was tested during development:

- User registration and login
- Duplicate email rejection
- Incorrect password rejection
- Backend password validation
- Missing and invalid JWT rejection
- Session persistence and logout
- Blog post creation, editing, and deletion
- Unauthorized editing and deletion prevention
- Image upload and display
- Rich text formatting
- Empty content rejection
- Malicious HTML sanitization
- Unsafe JavaScript link removal
- Responsive mobile layout
- Form accessibility checks
- Successful production build

## Future Improvements

- Dedicated blog post detail pages
- Comments and likes
- Blog categories and tags
- User profile management
- Cover image replacement and removal
- Automatic cleanup of unused images
- Improved session security
- API rate limiting
- Automated testing
- Frontend performance optimization

## Learning Outcomes

Through this project, I gained practical experience in:

- Building full-stack applications using the MERN stack
- Connecting React applications to REST APIs
- Managing application state
- Implementing authentication and authorization
- Working with cloud databases and object storage
- Handling file uploads
- Integrating third-party libraries
- Developing responsive interfaces
- Debugging and testing application functionality
- Deploying backend services
- Managing source code with GitHub

## Internship

- Organization: SYNTECXHUB
- Internship: Web Development
- Assignment: Week 4
- Project: Blog Application

Developed as part of the SYNTECXHUB Web Development Internship.
