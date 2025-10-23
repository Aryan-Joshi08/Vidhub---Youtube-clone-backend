# 🎬 VidHub - YouTube Clone Backend API

VidHub is a comprehensive YouTube clone backend built with Node.js, Express.js, and MongoDB, featuring JWT authentication, Cloudinary media storage, and RESTful API architecture. The platform supports video upload/streaming, user management, social interactions (likes, comments, subscriptions), playlist functionality, and analytics dashboards. Implemented with modern development practices including middleware architecture, file upload handling, password hashing, and comprehensive error handling. With 35+ endpoints covering authentication, video management, and social features, it demonstrates full-stack development expertise and scalable web application design. Perfect for showcasing technical skills while delivering a production-ready video sharing platform that replicates YouTube's core functionality.

## 📋 Table of Contents

- [🚀 Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📦 Installation](#-installation)
- [⚙️ Environment Variables](#️-environment-variables)
- [🔧 API Endpoints](#-api-endpoints)
- [📱 Postman Testing](#-postman-testing)
- [🏗️ Project Structure](#️-project-structure)
- [🔐 Authentication](#-authentication)
- [📊 Database Schema](#-database-schema)
- [🚀 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🚀 Features

### 🎥 **Video Management**
- ✅ Upload videos with thumbnails
- ✅ Video streaming and processing
- ✅ Video metadata management
- ✅ Publish/Unpublish videos
- ✅ Video search and filtering
- ✅ Video categories and tags

### 👤 **User Management**
- ✅ User registration and authentication
- ✅ JWT-based authentication
- ✅ Password encryption with bcrypt
- ✅ User profile management
- ✅ Avatar and cover image uploads
- ✅ Watch history tracking

### 💬 **Social Features**
- ✅ Comments system with nested replies
- ✅ Like/Unlike videos and comments
- ✅ Subscription system
- ✅ User channels and profiles
- ✅ Tweet/Post functionality

### 📋 **Playlist Management**
- ✅ Create and manage playlists
- ✅ Add/Remove videos from playlists
- ✅ Public/Private playlists
- ✅ Playlist sharing

### 📊 **Analytics & Dashboard**
- ✅ Channel analytics
- ✅ Video performance metrics
- ✅ Subscriber statistics
- ✅ Watch time tracking

### 🔒 **Security Features**
- ✅ JWT token authentication
- ✅ Password hashing with bcrypt
- ✅ CORS configuration
- ✅ Input validation and sanitization
- ✅ File upload security

---

## 🛠️ Tech Stack

### **Backend Technologies**
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Token authentication
- **bcrypt** - Password hashing
- **Cloudinary** - Cloud-based image/video storage
- **Multer** - File upload middleware

### **Development Tools**
- **Nodemon** - Development server
- **Postman** - API testing
- **Prettier** - Code formatting

### **Database**
- **MongoDB Atlas** - Cloud database service
- **Mongoose Aggregation** - Advanced queries
- **Pagination** - Efficient data loading


## 🔧 API Endpoints

### **🔐 Authentication & User Management**
```
POST   /api/v1/users/register          - Register new user
POST   /api/v1/users/login             - User login
POST   /api/v1/users/logout            - User logout
POST   /api/v1/users/refresh-token    - Refresh access token
POST   /api/v1/users/change-password  - Change password
GET    /api/v1/users/current-user     - Get current user
PATCH  /api/v1/users/update-account  - Update account details
PATCH  /api/v1/users/avatar          - Update avatar
PATCH  /api/v1/users/cover-image    - Update cover image
GET    /api/v1/users/c/:username    - Get channel profile
GET    /api/v1/users/history        - Get watch history
```

### **🎥 Video Management**
```
GET    /api/v1/videos/                    - Get all videos
POST   /api/v1/videos/                   - Upload video
GET    /api/v1/videos/:videoId           - Get video by ID
PATCH  /api/v1/videos/:videoId           - Update video
DELETE /api/v1/videos/:videoId           - Delete video
PATCH  /api/v1/videos/toggle/publish/:videoId - Toggle publish status
```

### **💬 Comments System**
```
GET    /api/v1/comments/:videoId         - Get video comments
POST   /api/v1/comments/:videoId         - Add comment
PATCH  /api/v1/comments/c/:commentId     - Update comment
DELETE /api/v1/comments/c/:commentId     - Delete comment
```

### **❤️ Likes & Interactions**
```
POST   /api/v1/likes/toggle/v/:videoId   - Toggle video like
POST   /api/v1/likes/toggle/c/:commentId - Toggle comment like
POST   /api/v1/likes/toggle/t/:tweetId   - Toggle tweet like
GET    /api/v1/likes/videos              - Get liked videos
```

### **📺 Subscriptions**
```
GET    /api/v1/subscriptions/c/:channelId    - Get subscribed channels
POST   /api/v1/subscriptions/c/:channelId    - Toggle subscription
GET    /api/v1/subscriptions/u/:subscriberId - Get channel subscribers
```

### **📋 Playlist Management**
```
POST   /api/v1/playlist/                           - Create playlist
GET    /api/v1/playlist/:playlistId                - Get playlist
PATCH  /api/v1/playlist/:playlistId                - Update playlist
DELETE /api/v1/playlist/:playlistId                - Delete playlist
PATCH  /api/v1/playlist/add/:videoId/:playlistId   - Add video to playlist
PATCH  /api/v1/playlist/remove/:videoId/:playlistId - Remove video from playlist
GET    /api/v1/playlist/user/:userId               - Get user playlists
```

### **📝 Tweets/Posts**
```
POST   /api/v1/tweets/                    - Create tweet
GET    /api/v1/tweets/user/:userId        - Get user tweets
PATCH  /api/v1/tweets/:tweetId           - Update tweet
DELETE /api/v1/tweets/:tweetId           - Delete tweet
```

### **📊 Dashboard & Analytics**
```
GET    /api/v1/dashboard/stats            - Get channel statistics
GET    /api/v1/dashboard/videos          - Get channel videos
```

### **🏥 Health Check**
```
GET    /api/v1/healthcheck/              - Health check endpoint
```

---

## 📱 Postman Testing

### **Import Postman Collection**
1. Download the Postman collection from the repository
2. Import it into Postman
3. Set up environment variables in Postman

### **Environment Variables for Postman**
```json
{
  "base_url": "http://localhost:8000",
  "access_token": "your_jwt_token_here",
  "refresh_token": "your_refresh_token_here"
}
```


