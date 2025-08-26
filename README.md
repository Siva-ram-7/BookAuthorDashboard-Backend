
## **Backend README (`backend/README.md`)**
```markdown
# Author Dashboard – Backend (Node.js + Express + MongoDB)

## Overview
This is the backend API for the mini author dashboard:
- Handles authentication (simple hardcoded login)
- Stores book metadata (title, genre, price, description, keywords, file URLs, cover URL)
- Communicates with MongoDB
- Provides API endpoints for frontend to upload and list books

## Tech Stack
Node.js + Express for the backend server

MongoDB for database

OpenAI Node.js SDK (via RapidAPI) to generate book description and keywords

Firebase Storage for PDF and cover image URLs (handled on frontend, but backend stores metadata)
- Runs on **port 3500** by default

## Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/Siva-ram-7/BookAuthorDashboard-Backend.git
   cd BookAuthorDashboard-Backend


2. Install dependencies
npm install



3. Configure environment variables

Create a .env file in the root folder using your own keys.
Do not commit this file. Use .env.example as a reference.

Example:

PORT=3005
CLUSTER=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
OPENROUTER_API_KEY=your_openrouter_api_key



Note: The real .env stays local. Reviewers should create their own MongoDB cluster URI.
If you want me to provide temporary DB access, contact me directly.


4. Start the backend
npm start

Server will run at:
http://localhost:3005






Creating a User for Testing

There is no frontend registration form.
To test authentication:

1.Run the backend server.

2.Use Postman (or curl) to send a POST request to /register with a JSON body matching the schema:
{
  "name": "Test Author",
  "email": "author@example.com",
  "password": "password123"
}


3.Log in using the /login endpoint:
{
  "email": "author@example.com",
  "password": "password123"
}




API Endpoints
User Routes (localhost:3005/user)

POST /user/create → Create a new user

POST /user/login → Log in as an existing user

Book Routes (localhost:3005/book)

POST /book/create → Upload book metadata (title, genre, price, PDF URL, cover URL, description, keywords)

GET /book/view → Fetch all books (for testing or admin use)

GET /book/view/:id → Fetch details of a specific book by ID

GET /book/viewbyUser/:id → Fetch all books uploaded by a specific user

PUT /book/update/:id → Update book metadata by ID

POST /book/analyze → Generate AI description and keywords (using RapidAPI integration)



Approach

Express routes handle user auth and book CRUD.

MongoDB stores user and book metadata.

Files (PDF + cover) are uploaded from frontend to Firebase.

Status change logic (Processing → Published after 5s) is handled on the frontend.

AI description and keyword generation is handled in the backend using the OpenAI Node.js SDK, which connects to a RapidAPI-powered AI model. The frontend simply triggers the backend API /book/analyze to generate the content.
