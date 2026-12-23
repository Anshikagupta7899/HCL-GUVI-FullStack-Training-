# MoneyMate – Income & Expense Tracker

MoneyMate is a responsive, browser-based personal finance tracker built with HTML5, CSS3 and vanilla JavaScript. It helps users record income and expenses, calculate their balance, and review transaction history.

## Features

- Add income and expense transactions with description, amount, category and date.
- Live total income, total expenses and available balance.
- Delete individual transactions or clear all transactions after confirmation.
- Search by description or category and filter by transaction type.
- Form validation for required fields and positive amounts.
- LocalStorage persistence, so data remains after refreshing the browser.
- Dark/light mode preference saved in LocalStorage.
- Export transaction history to CSV.
- Responsive layout for desktop, tablet and mobile.

## Tech stack

- HTML5 – semantic page structure and accessible form labels.
- CSS3 – custom properties, Flexbox, Grid and media queries.
- JavaScript ES6+ – DOM manipulation, event listeners, arrow functions, `const`/`let`, template literals, destructuring, array methods and LocalStorage.

No frameworks or libraries are used for application functionality.

## Run locally

1. Download or clone this repository.
2. Open the `index.html` file in a browser, or open the folder in VS Code and use the Live Server extension.
3. Add a transaction to get started.

## Project structure

```text
MoneyMate/
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
└── screenshots/
```

## Data and privacy

Transactions are stored in the browser's LocalStorage on the device and browser where the app is used. They are not sent to a server. Clearing browser site data may remove saved transactions. CSV export creates a local download.

## AI assistance disclosure

AI assistance was used for initial project planning, code drafting, debugging guidance and README wording. The project should be reviewed, tested and understood by the student before submission. The student should be prepared to explain the HTML structure, CSS layout, JavaScript functions, validation, calculations and LocalStorage implementation during the viva.

## Future improvements

- Edit an existing transaction.
- Monthly reports and category-wise charts.
- Optional currency conversion using a trusted exchange-rate API.
