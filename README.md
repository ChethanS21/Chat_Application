# 💬 Chat Application

A modern real-time chat application built using **React.js, Node.js, Express.js, MongoDB, and Socket.IO**.

The application allows users to create an account, log in, manage their profile, search for other users, send text and image messages, and view the online/offline status of users.

**Socket.IO** is used to enable real-time communication between users, allowing messages and online/offline status updates to be delivered instantly without requiring the page to be refreshed.

The application is designed with a modern dark glassmorphism interface using a **midnight, cyan, indigo, and violet** color theme.

---

# 🚀 Features

## 🔐 Authentication

* User registration
* User login
* JWT-based authentication
* Protected routes
* Logout functionality
* Authentication state management

## 💬 Real-Time Chat

* One-to-one messaging
* Real-time messaging using **Socket.IO**
* Send text messages
* Send image messages
* Search for users
* View conversation history
* Automatic message scrolling
* Real-time online/offline user status
* Unread message count

## 👤 Profile

* View profile
* Update full name
* Update bio
* Upload profile picture
* Display profile picture in conversations

## 🟢 Real-Time Online/Offline Status

The application uses **Socket.IO** to track and update users' connection status in real time.

Users can be shown as:

* **Online**
* **Offline**

The status is updated dynamically in the user list and chat interface without requiring a page refresh.

---

# 🛠️ Technologies Used

## Frontend

* React.js
* React Router
* Context API
* Tailwind CSS
* React Hot Toast
* Socket.IO Client
* JavaScript
* HTML
* CSS

## Backend

* Node.js
* Express.js
* REST APIs
* JWT Authentication
* Socket.IO

## Database

* MongoDB
* Mongoose

## Real-Time Communication

* **Socket.IO**
* WebSocket-based real-time communication

## Tools

* Git
* GitHub
* Postman
* Vercel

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

### 4. Establishing Real-Time Connection

After authentication, the client establishes a real-time connection with the backend using **Socket.IO**.

This connection allows the application to exchange events between connected users in real time.

### 5. User List

After logging in, users can see the available users in the sidebar.

### 6. Search

Users can search for other registered users using the search bar.

### 7. Start Chat

Selecting a user opens the conversation interface.

### 8. Send Messages

Users can send:

* Text messages
* Image messages

Messages can be delivered in real time using **Socket.IO**, while message data is persisted in MongoDB.

### 9. Real-Time Online/Offline Status

**Socket.IO** monitors active user connections and allows the application to update online/offline status dynamically.

When a user connects, their status can be displayed as **Online**.

When the user disconnects, their status can be updated to **Offline**.

### 10. Message Storage

Messages are stored in MongoDB and retrieved when a conversation is opened.

### 11. Profile Management

Users can update:

* Profile picture
* Full name
* Bio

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

The application uses **Socket.IO** to provide real-time online/offline user status.

The status is displayed as:

```text
Online
Offline
```

The status can be updated dynamically in the sidebar and conversation header.

---

## Message Read/Delivered Status

❌ **Not implemented**

Read and delivered indicators have not been implemented.

---

## Store Messages in Database

✅ **Implemented**

Messages are stored and retrieved using **MongoDB**.

---

## Real-Time Messaging

✅ **Implemented**

**Socket.IO** is used to enable real-time communication between connected users.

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
| Real-time messaging           | ✅ Implemented     |
| Messages stored in MongoDB    | ✅ Implemented     |
| Backend deployment            | ✅ Deployed        |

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

# 👨‍💻 Developer

Developed as part of a **Chat Application Development Assignment**.

### Technology Stack

```text
Frontend       → React.js
Backend        → Node.js + Express.js
Database       → MongoDB + Mongoose
Styling        → Tailwind CSS
Authentication → JWT
Real-Time      → Socket.IO
Deployment     → Vercel
```

---

# 📄 License

This project was developed for educational and assignment purposes.
