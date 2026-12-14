# Assignment 1: BMI Calculator (Node.js + Express)

**Name:** Aisha Yerkinbek
**Group:** SE-2513

## Objective

Build a simple web app with Node.js and Express. The user enters weight and height, the server calculates BMI and shows the result with a category.

## How to run

```
npm install
npm start
```

Open http://localhost:3000 in the browser.

For development you can use npm run dev. It restarts the server when you save a file.

## Technologies

- Node.js
- Express
- HTML
- CSS

## Project structure

```
bmi-calculator/
├── server.js        – starts the Express server on port 3000
├── routes/bmi.js    – routes: GET / and POST /calculate-bmi
├── utils/bmi.js     – validation, BMI formula, categories
├── views/page.js    – HTML page (form and result)
└── public/style.css – styles
```

## Step 1. Create the project

I created a new project with npm init -y. This command makes the package.json file.

![npm init](screenshots/01-npm-init.png)

Then I installed Express with npm install express.

![install express](screenshots/02-install-express.png)

## Step 2. Create the Express server

In server.js I created the server. It listens on port 3000.

- express.urlencoded() reads form data and puts it in req.body.
- express.static() gives the CSS file to the browser.
- At the end there is a 404 handler for unknown pages.

![server.js](screenshots/03-server.png)

## Step 3. Create the routes

In routes/bmi.js I made two routes:

- **GET /** shows the form.
- **POST /calculate-bmi** gets weight and height from the form, checks them, calculates BMI and shows the result.

If the data is wrong, the server sends status **400** and an error message.

![routes](screenshots/04-routes.png)

## Step 4. Validation and BMI calculation

In utils/bmi.js there are three functions:

- validateInput() checks that both values exist, are numbers and are bigger than 0.
- calculateBMI() uses the formula **BMI = weight (kg) / height² (m)**. The user enters height in cm, so I divide it by 100 to get meters.
- getCategory() returns the category:

| BMI | Category |
|---|---|
| < 18.5 | Underweight |
| 18.5 – 24.9 | Normal weight |
| 25 – 29.9 | Overweight |
| ≥ 30 | Obese |

![utils](screenshots/05-utils.png)

## Step 5. User interface

The page has a form with two fields and a button. I used CSS for the layout, inputs and button. The design is pink and works on mobile too.

![empty form](screenshots/06-empty-form.png)

## Step 6. Results

The result has a different color for each category.

**Underweight**

![underweight](screenshots/07-underweight.png)

**Normal weight**

![normal](screenshots/08-normal.png)

**Overweight**

![overweight](screenshots/09-overweight.png)

**Obese**

![obese](screenshots/10-obese.png)

## Step 7. Input check in the browser

If the fields are empty or the numbers are not positive, the browser shows an alert. The server also checks the data, because we can't trust the frontend.

![validation alert](screenshots/11-validation-alert.png)

## AI tools

I used Claude (AI assistant) to explain backend topics (HTTP, Node.js, Express), to check my code, to help me fix errors I got while writing the code, to help with CSS styling and to write this README. I checked and tested everything myself.

## Summary

In this assignment I learned how to create a server with Node.js and Express, how routes work (GET and POST), how to read form data with req.body and why validation on the server is important. I also learned that changes in server files need a server restart, but CSS changes only need a page refresh.
