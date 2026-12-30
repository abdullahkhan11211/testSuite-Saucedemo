# SauceDemo Cypress suite

## Run
Needs Node.js and Google Chrome.

    npm install
    npm run test:e2e   # your 8 steps, visible in Chrome
    npm test           # all 10 tests, headless
    npm run open       # interactive runner

## Coverage
| ID | Area | Scenario |
|----|------|----------|
| TC01 | E2E | Login, add 2 items, checkout, finish, PDF downloaded |
| TC02-05 | Login | Wrong password, locked user, missing username, missing password |
| TC06-07 | Cart | Remove item, continue shopping |
| TC08-10 | Checkout | Missing first name, last name, postal code |

## Structure
- cypress/e2e: tests
- cypress/pages: page objects (selectors and actions)
- cypress/fixtures: test data
- cypress/support: custom command and shared flows

The PDF test checks the file exists, is a PDF and is not empty. It does not check the text inside.
