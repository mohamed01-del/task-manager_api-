# Task Manager API

## Project Description
A fully-featured RESTful Task Manager API designed to help users securely manage their daily tasks. The API is built using modern backend technologies and adheres strictly to industry best practices, including robust security, data isolation, and comprehensive error handling. Users can create accounts, log in securely, and perform complete CRUD (Create, Read, Update, Delete) operations on their personal tasks.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **Security & Password Hashing:** bcryptjs
- **Validation:** express-validator

## Installation and Setup Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/) installed (v14 or higher recommended).
- A running instance of [MongoDB](https://www.mongodb.com/try/download/community) or a MongoDB Atlas connection string.

### 2. Clone the Repository
Clone this repository to your local machine:
```bash
# If cloned via Git, or navigate to your unzipped folder
cd task-manager-api
```

### 3. Install Dependencies
Run the following command to install the required Node.js packages:
```bash
npm install
```

### 4. Environment Configuration
Create a `.env` file in the root directory of the project and add your specific configuration. Example:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task-manager
JWT_SECRET=your_super_secret_jwt_key
```

### 5. Start the Server
Start the API in development mode (if you have `nodemon` installed):
```bash
npm run dev
# OR simply run:
node server.js
```
The server should log: `Server started on port 5000` and `MongoDB Connected`.

---

## API Endpoints

### Authentication Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Log in and receive a JWT token | No |

### Task Routes
*All task routes require an Authorization header formatted as: `Bearer <token>`*

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | Retrieve all tasks for the logged-in user |
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks/:id` | Retrieve a specific task by its ID |
| `PUT` | `/api/tasks/:id` | Update an existing task (e.g., mark as completed) |
| `DELETE` | `/api/tasks/:id` | Delete a specific task |

---

## How to Test with Postman

1. **Import the Collection:** In your project directory, locate the `postman_collection.json` file. Open Postman, click on **Import**, and upload this file.
2. **Register a User:** 
   - Open the imported collection and select the **Auth -> Register User** request.
   - Click **Send**.
   - Copy the `token` from the response.
3. **Set Up Authentication:**
   - In Postman, go to the top level of the Collection, click the **Variables** tab or set up an Environment variable named `token`.
   - Alternatively, you can edit the Collection's **Authorization** tab, select **Bearer Token**, and paste your token. The imported collection is set up to automatically use the `{{token}}` variable.
4. **Create a Task:**
   - Navigate to the **Tasks -> Create Task** request. Ensure the Authorization tab is using your Bearer token.
   - Modify the body if you like, and click **Send**.
5. **Mark Task as Completed:**
   - Copy the `_id` of your newly created task.
   - Open the **Update Task** request, replace the `:id` parameter in the URL with your copied ID.
   - In the Body tab, change `"completed": true` and click **Send**.
