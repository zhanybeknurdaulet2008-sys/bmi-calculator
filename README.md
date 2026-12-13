# Assignment 1: BMI Calculator with Routing in Node.js

**Name:** Zhanybek Nurdaulet
**Group:** SE-2514

## Objective

The goal of this assignment is to learn Node.js routing and HTTP request handling by building a BMI (Body Mass Index) calculator web service with Express. The user enters weight (kg) and height (m), the server validates the input, calculates BMI, determines the category and displays a color-coded result on the page.

## Project Structure

```
bmi-calculator/
├── server.js        # Express server, middleware and routes
├── bmi.js           # Validation, BMI formula, category logic
├── views.js         # HTML rendering helpers
├── public/
│   └── style.css    # Styling (responsive, color-coded results)
├── screenshots/     # Screenshots used in this report
├── package.json
└── README.md
```

## How to Run

```bash
npm install
npm start
```
Open http://localhost:3000

---

## Step 1 – Create a new Node.js project

Node.js was installed from the official website. The project was initialized with `npm init -y` and Express was installed with `npm install express`.

![Step 1 – npm install and server start](screenshots/00-terminal.png)

## Step 2 – Create an Express server

`server.js` creates an Express app that listens on port 3000. The terminal shows `BMI calculator running at http://localhost:3000`.

![Step 2 – Server running](screenshots/00-terminal.png)

## Step 3 – Middleware and request parsing

`app.use(express.urlencoded({ extended: true }))` was added so that POST form data is available in `req.body`. `express.static` serves the CSS file from the `public` folder.

## Step 4 – BMI calculator endpoints

- `GET /` renders the HTML form with weight and height inputs.
- `POST /calculate-bmi` reads `weight` and `height` from `req.body` and calculates BMI.

![Step 4 – GET / form](screenshots/01-form.png)

**Server-side validation** (in `bmi.js`) checks that both values are present, are finite numbers and are strictly greater than 0. Invalid input returns HTTP status 400 and an error message.

![Step 4 – Empty input error](screenshots/02-error.png)

![Step 4 – Invalid input error](screenshots/07-invalid.png)

## Step 5 – Return the BMI result

Formula: `BMI = weight (kg) / height² (m)`

| Category | BMI |
|---|---|
| Underweight | < 18.5 |
| Normal weight | 18.5 – 24.9 |
| Overweight | 25 – 29.9 |
| Obese | ≥ 30 |

The category thresholds use `if` checks (`< 18.5`, `< 25`, `< 30`, otherwise) so there are no gaps between ranges. The BMI value and category are displayed on the web page.

**Underweight** (50 kg, 1.80 m → 15.4)

![Underweight](screenshots/03-underweight.png)

**Normal weight** (70 kg, 1.75 m → 22.9)

![Normal weight](screenshots/04-normal.png)

**Overweight** (80 kg, 1.75 m → 26.1)

![Overweight](screenshots/05-overweight.png)

**Obese** (100 kg, 1.70 m → 34.6)

![Obese](screenshots/06-obese.png)

## Step 6 – Enhance the user interface

A clean, responsive card layout was created with CSS: styled inputs and button, error messages and a color-coded result (blue – Underweight, green – Normal, yellow – Overweight, red – Obese). A media query adapts the layout for small screens.

![Step 6 – Mobile view](screenshots/08-mobile.png)

---

## Summary of Work Process

In this assignment I built a BMI calculator web service using Node.js and Express. First, I installed Node.js and Express, then created a server on port 3000 with two routes: GET / to show the form and POST /calculate-bmi to process the input. The most important part for me was server-side validation: the server checks that both values are present, are valid numbers and are greater than 0, and returns a clear error message otherwise. I also separated the code into modules (server.js, bmi.js and views.js) to keep it organized. To test the app, I tried values for each category (Underweight, Normal, Overweight, Obese) as well as empty and invalid input, and I checked the layout on a mobile screen size. During this work I learned how routing and middleware work in Express, how express.urlencoded makes form data available in req.body, and how GET and POST requests differ.