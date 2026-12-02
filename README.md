# BloodLink – Share Life, Give Blood

Assignment project for BrainyBeam Infotech: a responsive login and registration UI for a blood donation platform, built with HTML, Tailwind CSS and vanilla JavaScript.

## Tasks

1. **Login Page UI**: `login.html`
2. **Login Form Validation (JavaScript)**: `js/login.js`
   - Email and password are required
   - Email must be valid
   - Password must be at least 6 characters
3. **Registration Page UI**: `register.html`
   - Full name, email, phone number, blood group (A+, A−, B+, B−, AB+, AB−, O+, O−), password and confirm password
   - Validated by `js/register.js`

## Project structure

```
├── index.html              Redirects to login.html
├── login.html              Login page
├── register.html           Registration page
└── js/
    ├── tailwind-config.js  Brand red colour palette
    ├── validation.js       Shared validation and UI helpers
    ├── login.js            Login form validation
    └── register.js         Registration form validation
```

## Running

There is no build step. Open `login.html` in a browser. Tailwind CSS loads from its CDN, so an internet connection is needed for styling.
