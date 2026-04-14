# Personal Finance Tracker

A full-stack personal finance management application built with **React**, **Laravel**, **Inertia.js**, and **MySQL**.  
It allows users to track income and expenses, filter transactions, and view spending trends through data visualization.

---

##  Overview
This application helps users manage their personal finances by recording transactions, organizing financial data, and providing visual insights into spending behavior.

The system combines a Laravel backend with a React frontend, using Inertia.js to connect server-side routing with client-side rendering.

---

##  Features

-  Secure authentication using Google and GitHub OAuth (Laravel Socialite)
-  Add, edit, and delete income and expense transactions
-  Multi-criteria filtering (by date, category, and keyword)
-  Monthly spending visualization using charts
-  Seamless page rendering using Inertia.js
-  Responsive and user-friendly interface

---

##  Tech Stack

**Frontend:**
- React

**Backend:**
- Laravel
- PHP

**Database:**
- MySQL

**Authentication:**
- Laravel Socialite (Google & GitHub OAuth)

**Integration:**
- Inertia.js (`Inertia::render()` for linking backend routes to React components)

---

##  Demo
Watch the project in action:  
 [Insert your video link here]

---

##  Screenshots

**Dashboard**
![Dashboard](screenshot/dashboard.PNG)

**Transactions Page**
![Transactions](screenshot/transactions.PNG)

**Analytics / Charts**
![Charts](screenshot/charts.PNG)

---

##  How It Works

- Users log in using Google or GitHub OAuth
- Laravel handles authentication and backend logic
- Transactions are stored and retrieved from a MySQL database
- React displays the UI components
- Inertia.js connects backend routes to frontend pages using `Inertia::render()`
- Data is filtered and visualized through charts

---

##  Key Learnings

- Integrating React with Laravel using Inertia.js
- Implementing OAuth authentication using Laravel Socialite
- Building CRUD-based financial transaction systems
- Creating filtering systems for structured data
- Displaying financial data using charts for better insights

---
