# Instagram Mini – MERN Stack Project

This project is a mini Instagram-like application built using the MERN stack as part of **Task 1**.

The main focus of this project is the **backend logic and API functionality**.  
A simple React frontend is included to demonstrate authentication, feed fetching, and post creation.

---

## Tech Stack Used

- MongoDB – database
- Express.js – backend framework
- Node.js – runtime environment
- React.js – frontend library

---

## Features Implemented

### Authentication
- User signup and login
- Password hashing using bcrypt
- JWT-based authentication
- Middleware to protect authenticated routes

### User Features
- Users can follow other users
- Users can unfollow other users
- Proper follower and following relationships are maintained

### Post Features
- Authenticated users can create posts
- Each post contains:
  - Image URL
  - Caption
- Users can like and unlike posts
- Users can comment on posts
- Comments store both the user and the comment text

### Feed
- An API to fetch a user’s feed
- Feed displays posts only from users that the logged-in user follows

---

## Frontend Overview

The frontend is a **minimal React application** created only to show how backend is working

### Screens Implemented
- Login
- Signup
- Home Feed
- Create Post

Frontend implementation details:
- React is used for UI
- Axios is used for API calls
- react-router-dom is used for routing
- JWT token is stored in localStorage for authentication

---

## API Testing

All backend APIs (authentication, follow/unfollow, posts, likes, comments, and feed) were tested using **Hoppscotch**.

---

## How to Run the Project

Make sure the following are installed on your system:

 Node.js
 npm
 MongoDB (running locally)

nodemon server.js
If the server starts successfully, you should see messages indicating:

The server is running on port 8080

MongoDB is connected

http://localhost:8080

Open a new terminal window.

Open http://localhost:3000 in your browser.

Register a new user using the signup page.

Login with the registered credentials.

View the home feed.

Create new posts using an image URL and caption.

Like and comment on posts directly from the feed.

Navigate to the frontend folder:

cd frontend
npm install
npm start

### Backend Setup

Open a terminal and navigate to the project root directory.
* Install backend dependencies:
```bash
npm install
nodemon server.js

