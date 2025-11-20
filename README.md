# Prestashop Demo – Login & Register Tests (Playwright)

This project contains automated tests for the Register and Login user flows on the Prestashop demo store, related to the Automacity QA Internship:
https://demo.prestashop.com/

The tests cover the user story:
- The user can register  
- The user can login  

All interactions with the shop are performed inside the `#framelive` iframe used by the demo environment.

---

## Technologies Used

- Playwright Test  
- TypeScript  
- Node.js  

---

## Setup

1. Install dependencies:

npm install

2. Install Playwright browsers:

npx playwright install

---

## Running the Tests

Run all tests:

npx playwright test

---

Run with visible browser:

npx playwright test --headed

---

Run only one test:

npx playwright test tests/register.spec.ts --headed 

or

npx playwright test tests/login.spec.ts --headed

or

npx playwright test tests/prestashop.spec.ts --headed

---

## Test Scenarios

### `prestashop.spec.ts`
Checks that the demo store loads and that the login page is accessible.

### `register.spec.ts`
Covers the registration process using a unique email each time and verifies that the user is logged in afterward.

### `login.spec.ts`
Registers a user, logs out, then logs in again with the same credentials to confirm the login flow works.

---









