# 💬 Chat Application

A modern real-time chat application built using **React.js, Node.js, Express.js, and MongoDB**.

The application allows users to create an account, log in, manage their profile, search for other users, send text and image messages, and view the online/offline status of users.

The application is designed with a modern dark glassmorphism interface using a **midnight, cyan, indigo, and violet** color theme.

---

## 🌐 Live Application

### Frontend

**Chat Application:**

https://chat-application-cyan-two-35.vercel.app/login

### Backend

**Backend API:**

https://chat-application-backend-theta-six.vercel.app

### Deployment

* Frontend: **Vercel**
* Backend: **Vercel**
* Database: **MongoDB**

---

# 🚀 Features

## 🔐 Authentication

* User registration
* User login
* JWT-based authentication
* Protected routes
* Logout functionality
* Authentication state management

## 💬 Chat

* One-to-one messaging
* Send text messages
* Send image messages
* Search for users
* View conversation history
* Automatic message scrolling
* Online/offline user status
* Unread message count

## 👤 Profile

* View profile
* Update full name
* Update bio
* Upload profile picture
* Display profile picture in conversations

## 🟢 Online/Offline Status

The application displays the current status of users.

Users can be shown as:

* **Online**
* **Offline**

The status is displayed in the user list and chat interface.

---

# 🛠️ Technologies Used

## Frontend

* React.js
* React Router
* Context API
* Tailwind CSS
* React Hot Toast
* JavaScript
* HTML
* CSS

## Backend

* Node.js
* Express.js
* REST APIs
* JWT Authentication

## Database

* MongoDB
* Mongoose

## Tools

* Git
* GitHub
* Postman
* Vercel

---

# 📁 Project Structure

```text
Chat Application/
│
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Chatcontainer.jsx
│   │   │   └── RightsideBar.jsx
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ChatContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Profilepage.jsx
│   │   │
│   │   ├── library/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── ...
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

> The exact folder structure may vary depending on the final project organization.

---

# ⚙️ Project Setup

## Prerequisites

Make sure the following are installed:

* Node.js
* npm
* MongoDB or MongoDB Atlas
* Git

Check your Node.js installation:

```bash
node --version
```

Check npm:

```bash
npm --version
```

---

# 📥 Clone the Repository

Clone the GitHub repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd "Chat Application"
```

---

# 🎨 Frontend Setup

Navigate to the frontend folder:

```bash
cd client
```

Install the required dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

---

# 🖥️ Backend Setup

Open a new terminal.

Navigate to the backend directory:

```bash
cd server
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Replace the placeholder values with your actual configuration.

Start the backend server:

```bash
npm run server
```

If your project uses `npm start`, you can use:

```bash
npm start
```

The backend will normally run at:

```text
http://localhost:5000
```

---

# 🔐 Environment Variables

The backend requires the following environment variables:

| Variable      | Description                            |
| ------------- | -------------------------------------- |
| `PORT`        | Port used by the Express server        |
| `MONGODB_URI` | MongoDB connection string              |
| `JWT_SECRET`  | Secret key used for JWT authentication |

### Example

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chatapp
JWT_SECRET=your_secret_key
```

> Do not commit the `.env` file to GitHub.

Add the following to `.gitignore`:

```gitignore
node_modules/
.env
.env.*
dist/
```

---

# 🔄 How the Application Works

### 1. User Registration

A new user can create an account by providing:

* Full name
* Email address
* Password
* Bio

### 2. Login

Registered users can log in using their email address and password.

### 3. Authentication

The backend authenticates users using JWT-based authentication.

### 4. User List

After logging in, users can see the available users in the sidebar.

### 5. Search

Users can search for other registered users using the search bar.

### 6. Start Chat

Selecting a user opens the conversation interface.

### 7. Send Messages

Users can send:

* Text messages
* Image messages

### 8. Message Storage

Messages are stored in MongoDB and retrieved when a conversation is opened.

### 9. Online/Offline Status

The application displays whether another user is currently online or offline.

### 10. Profile Management

Users can update:

* Profile picture
* Full name
* Bio

---

# 🎨 Design Decisions

The application uses a modern **dark glassmorphism design**.

## Color Theme

The main design uses:

* Midnight dark background
* Cyan primary accent
* Indigo secondary accent
* Violet gradient highlights
* Transparent glass panels
* Subtle borders
* Soft neon glow effects

## UI Design

The interface consists of:

* User sidebar
* Main chat area
* Profile/media sidebar
* Glass-style input fields
* Gradient action buttons
* Rounded cards
* Modern profile avatars
* Online status indicators

The goal was to create a modern chat interface that feels visually consistent across the login, profile, sidebar, chat, and user-information sections.

---

# 📱 Responsive Design

The application is designed to work across different screen sizes.

### Desktop

The application displays:

```text
┌────────────┬──────────────────────┬─────────────┐
│            │                      │             │
│   Users    │     Chat Area        │   Profile   │
│            │                      │   & Media   │
│            │                      │             │
└────────────┴──────────────────────┴─────────────┘
```

### Mobile

On smaller screens, the application adapts the layout so users can navigate between the user list and chat interface more easily.

The profile/media sidebar is hidden on smaller screens where necessary.

---

# ⭐ Bonus Features

The assignment provided the following optional bonus features.

## Username-Based Login

❌ **Not implemented**

The current authentication flow uses email and password.

---

## Typing Indicator

❌ **Not implemented**

A typing indicator has not been implemented.

---

## Online/Offline User Status

✅ **Implemented**

The application displays the user's current status as:

```text
Online
Offline
```

Online status is displayed in the sidebar and conversation header.

---

## Message Read/Delivered Status

❌ **Not implemented**

Read and delivered indicators have not been implemented.

---

## Store Messages in Database

✅ **Implemented**

Messages are stored and retrieved using **MongoDB**.

---

## Backend Deployment

✅ **Implemented**

The backend has been deployed using **Vercel**.

---

# 📊 Bonus Feature Summary

| Feature                       | Status            |
| ----------------------------- | ----------------- |
| Username-based login          | ❌ Not implemented |
| Typing indicator              | ❌ Not implemented |
| Online/offline user status    | ✅ Implemented     |
| Message read/delivered status | ❌ Not implemented |
| Messages stored in MongoDB    | ✅ Implemented     |
| Backend deployment            | ✅ Deployed        |

---

# 🗄️ Database

The application uses **MongoDB** as its database.

Mongoose is used to interact with MongoDB from the Node.js/Express backend.

The database is used for storing application data including:

* User information
* Profile information
* Messages
* Authentication-related data

---

# 🧪 Testing the Application

The application can be tested using the following steps:

1. Open the deployed frontend.
2. Create a new user account.
3. Log in using the created account.
4. Create another user account.
5. Log in with the second account.
6. Search for the other user.
7. Select the user from the sidebar.
8. Send a text message.
9. Send an image message.
10. Check whether the user appears online.
11. Log out and verify that the user appears offline.
12. Update the profile information.

---

# 🌐 Deployment

## Frontend Deployment

The React frontend is deployed on **Vercel**.

Live URL:

https://chat-application-cyan-two-35.vercel.app/login

## Backend Deployment

The Node.js/Express backend is deployed on **Vercel**.

Backend URL:

https://chat-application-backend-theta-six.vercel.app

## Database

The application uses MongoDB for persistent data storage.

---

# 📦 Submission

The final submission contains:

* GitHub repository
* Live frontend application
* Deployed backend
* README.md
* Screen recording of the application

## GitHub Repository

```text
YOUR_GITHUB_REPOSITORY_URL
```

## Live Frontend

```text
https://chat-application-cyan-two-35.vercel.app/login
```

## Live Backend

```text
https://chat-application-backend-theta-six.vercel.app
```

## Screen Recording

```text
YOUR_GOOGLE_DRIVE_SCREEN_RECORDING_URL
```

> Replace the placeholders above with your actual GitHub repository and Google Drive screen-recording links before submission.

---

# 📹 APK / Screen Recording

This project is developed using **React.js for the web** and is not a React Native application.

Therefore, an APK file is not applicable.

A screen recording of the working application can be submitted through Google Drive as requested in the assignment.

---

# 🚧 Future Improvements

The following features could be added in future versions:

* Typing indicator
* Message delivered status
* Message read status
* Message deletion
* Message editing
* Group conversations
* Voice calling
* Video calling
* Emoji support
* File/document sharing
* Push notifications
* Message search
* Cloud-based image storage
* Improved notification system
* Additional authentication options

---

# 🔒 Security Considerations

* Sensitive environment variables are stored in `.env`.
* JWT is used for authentication.
* Passwords should be securely hashed before being stored.
* `.env` files should not be committed to GitHub.
* MongoDB credentials should never be exposed publicly.

---

# 👨‍💻 Developer

Developed as part of a **Chat Application Development Assignment**.

### Technology Stack

```text
Frontend   → React.js
Backend    → Node.js + Express.js
Database   → MongoDB
Styling    → Tailwind CSS
Auth       → JWT
Deployment → Vercel
```

---

# 📄 License

This project was developed for educational and assignment purposes.

```
```
