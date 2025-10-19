# Demoblaze E2E Automation Suite (Cypress)

## Overview
Automated end-to-end tests for the [Demoblaze](https://www.demoblaze.com) web app using **Cypress.io**.  
Covers critical user journeys: Sign-Up, Login, and Purchase. Designed for clarity, stability, and maintainability.

---

## Test Coverage
### 🔹 Sign-Up
- New user registration (unique username per run)
- Existing user validation (negative)

### 🔹 Login
- Valid login with correct credentials
- Wrong password validation
- Empty field validation

### 🔹 Purchase
- Complete purchase flow for a laptop
- Cart and order confirmation verification

---

## Setup Instructions

### Prerequisites
- Node.js (v18 or later)
- npm (comes with Node)

### Installation
```bash
git clone https://github.com/<samikhann>/demoblaze-e2e.git
cd demoblaze-e2e
npm install
```

---

## Environment Setup
Create a file named **`cypress.env.json`** in the project root:

```json
{
  "username": "XXXXXXXXX",
  "password": "XXXXXXXXX",
  "cardNumber": "XXXXXXXXXXXXX",
  "cardName": "XXXXXXXXX",
  "cardMonth": "XX",
  "cardYear": "XXXX",
}
```

> This file is ignored in `.gitignore` to keep credentials private.

---

## Running Tests
### Run in interactive mode
```bash
npx cypress open
```

### Run in headless mode
```bash
npx cypress run
```
---

## Test Design & Approach
- Focused on key user flows: authentication and purchase.
- Combined smart UI waits with short fixed waits for backend delays.
- Independent tests — no data or order dependencies.
- Credentials and sensitive test data managed via **Cypress environment variables**.

---

## AI Tool Disclosure
AI assistance (ChatGPT) was used for **brainstorming and code structuring only**.  
All test logic, implementation, and design decisions are my own.

---

## Author
**Muhammad Sami Khan**  
📧 [khanmuhammadsami18@gmail.com](mailto:khanmuhammadsami18@gmail.com)