# PathNova Career Registration API

PathNova is a simple career registration platform built using Node.js, Express.js, and MongoDB Atlas. Users can register for different career paths, and their information is stored securely in the database.

## 🚀 Features

* Register new candidates
* View all registered candidates
* Delete candidate records
* MongoDB Atlas database integration
* Server-side validation
* Duplicate email checking
* REST API endpoints
* Health check route

## 🛠️ Technologies Used

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* CORS
* HTML
* CSS
* JavaScript

## 📡 API Endpoints

| GET | `/` | Load the frontend application |
| GET | `/health` | Check server status |
| GET | `/candidates` | Get all registered candidates |
| POST | `/candidates` | Register a new candidate |
| DELETE | `/candidates/:id` | Delete a candidate by ID |

## ▶️ Run the Project

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

Open in browser:

```bash
http://localhost:5000
```
## 📂 Project Structure

PathNova/
│
├── public/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── README.md

## 👨‍💻 Author

**Inza Tariq**

