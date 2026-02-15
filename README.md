# 🌍 Country Capital Quiz App

A simple full-stack quiz application built with **Node.js, Express, PostgreSQL, EJS, and Vanilla JavaScript**.
Users are shown a random country and must enter its capital. The app instantly tells whether the answer is correct or wrong and updates the score.

---

## 🚀 Features

* Random country question generator
* Real-time answer validation (no page reload for checking)
* Score tracking
* Responsive UI
* PostgreSQL database integration
* Clean and minimal design
* Beginner-friendly project structure

---

## 🛠 Tech Stack

**Frontend**

* HTML
* CSS
* JavaScript
* EJS templating

**Backend**

* Node.js
* Express.js

**Database**

* PostgreSQL

---

### 2️⃣ Install Dependencies

```
npm install
```

---

### 3️⃣ Setup PostgreSQL Database

Create database:

```
CREATE DATABASE World;
```

Create table:

```
CREATE TABLE capitals(
    id SERIAL PRIMARY KEY,
    country VARCHAR(100),
    capital VARCHAR(100)
);
```

Insert sample data:

```
INSERT INTO capitals(country, capital)
VALUES
('France','Paris'),
('India','New Delhi'),
('Japan','Tokyo');
```

---

### 4️⃣ Configure Database Connection

In **index.js**, edit credentials:

```js
const db = new pg.Client({
    user: 'postgres',
    host: 'localhost',
    password: 'YOUR_PASSWORD',
    database: 'World',
    port: 5432
});
```

---

### 5️⃣ Run Server

```
node index.js
```

Open browser:

```
http://localhost:3000
```

---

## 🎮 How It Works

1. Server loads countries from PostgreSQL.
2. Random country is selected.
3. User enters capital.
4. Frontend sends answer using fetch API.
5. Backend checks correctness.
6. JSON response is returned.
7. UI displays result and updates score.

---

## 🧠 Learning Concepts Demonstrated

* Express routing
* PostgreSQL queries
* Async/Await
* Fetch API
* DOM manipulation
* API response handling
* State management
* EJS templating

---

## 🧑‍💻 Author

**Haazim**

⭐ If you like this project, consider giving it a star!
