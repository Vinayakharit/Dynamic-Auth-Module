# Dynamic Authentication Module

A zero-dependency, client-side authentication UI built with vanilla JavaScript, HTML, and CSS. This module implements real-time input validation, strict password policies, and responsive visual feedback using modern UI/UX principles.

## Features

- **Modern UI**: Card-based layout with subtle shadows, transitions, and a clean aesthetic.
- **Real-Time Validation**: Validates fields on keystroke using a debounced input handler (~50-80ms) for high performance without jank.
- **Strict Password Policy**: Requires a minimum of 8 characters, 1 uppercase, 1 lowercase, 1 number, and 1 special character.
- **Password Strength Meter**: Visual indicator of password complexity (Weak, Fair, Good, Strong).
- **Instant Visual Feedback**: Green/red border states, checkmark/X icons, and inline helper text.
- **Modular Architecture**: 
  - Pure functions in `validator.js` that can be dropped into any project.
  - Decoupled DOM manipulation in `ui.js`.
  - State and event wiring in `main.js`.
- **Zero Dependencies**: Pure HTML, CSS, and JS (ES6 Modules). No frameworks or build steps required.

## Folder Structure

```text
.
├── index.html           # Main markup and form structure
├── style.css            # Styles, variables, and animations
├── README.md            # Project documentation
└── js/
    ├── main.js          # Event listeners, state management, and debouncing
    ├── ui.js            # DOM manipulation (valid/invalid states, strength meter)
    └── validator.js     # Pure validation logic (regex checks, strength calculation)
```

## How It Works

### Validation Module (`validator.js`)
The core validation logic is separated from the UI. Functions like `validateEmail`, `validatePassword`, and `calculatePasswordStrength` take string inputs and return standardized object responses (e.g., `{ isValid: boolean, message: string }`). This ensures the logic can be tested or reused in different environments (like a Node.js backend) without modification.

### UI Module (`ui.js`)
All DOM interactions are centralized here. Functions like `setFieldValid` or `updatePasswordStrengthUI` receive simple parameters (element IDs or configuration objects) and apply the necessary CSS classes or style changes.

### Main Wiring (`main.js`)
This file connects the DOM events to the validation and UI modules. It manages a simple local state to track the validity of each field and conditionally enables the submit button when all requirements are met. It also includes a custom `debounce` function to limit the frequency of validation checks as the user types.

## Running the Project

Since this project uses no external libraries or build tools, running it is incredibly simple:

1. Clone or download the repository.
2. Open `index.html` directly in any modern web browser.
3. If testing locally with `file://` protocol, ensure your browser supports ES6 modules (most modern browsers do). If you encounter CORS issues with ES modules on local file systems, you can serve the directory using a simple local server, such as:
   - Python: `python -m http.server 8000`
   - Node (npx): `npx serve .`

## Usage Examples (Validation Module)

```javascript
import { validatePassword, calculatePasswordStrength } from './js/validator.js';

const result = validatePassword('WeakPass'); 
// { isValid: false, message: 'Needs 1 number' }

const strength = calculatePasswordStrength('SuperS3cr3t!');
// { score: 4, label: 'Strong', color: '#10b981', width: '100%' }
```
