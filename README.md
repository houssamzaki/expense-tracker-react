# Expense Tracker

A simple, clean expense tracker built with **React + Vite** and connected to a **PHP + MySQL** backend API.

## Features

- **Authentication:** Sign up, log in, and log out with PHP session cookies.
- **Expenses:** Add, edit, delete, and filter expenses by category.
- **Monthly Budgets:** Set and manage monthly budgets per category.
- **Charts:** Spending by Category (Doughnut) and Budget vs Expense (Bar) powered by `chart.js`.

## Tech Stack

- **Frontend:** React, Vite, Axios, Chart.js (`react-chartjs-2`)
- **Backend:** PHP, MySQL (XAMPP)

## Getting Started

1. Place `expense-tracker-api` in your XAMPP `htdocs` folder, start **Apache** and **MySQL**, and import `schema.sql` into MySQL.
2. Install dependencies and start the frontend:
   ```bash
   npm install
   npm run dev
   ```

## Note

- The backend API (`expense-tracker-api`) was built **without any AI involved**.
- This React project was built by me with a little AI help, especially for the charts and styling.
