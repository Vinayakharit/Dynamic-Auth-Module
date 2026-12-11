# Dynamic Authentication Module

A simple sign-up form built with HTML, CSS and plain JavaScript that checks the user's input as they type.

## Features

- **Live email check:** shows an error until the email looks like `name@site.com`
- **Password rules:** at least 8 characters, with an uppercase letter, a lowercase letter, a number and a special character
- **Password strength meter:** Weak / Fair / Good / Strong, with a coloured bar
- **Confirm password:** checks that both passwords match
- **Smart Sign Up button:** stays disabled until every field is valid
- **Visual feedback:** green or red borders, tick/cross icons and helper messages

## How it works

All the logic is in `script.js`:

1. `addEventListener("input", ...)` runs a check every time the user types.
2. Regular expressions such as `/[A-Z]/` test each password rule.
3. Depending on the result, the field's CSS class is set to `valid` or `invalid`, and `style.css` shows the matching colours and icons.
4. The strength meter gives one point per rule passed and sets the bar's width and colour.

## Files

```text
index.html   page structure (the form)
style.css    design, colours and valid/invalid states
script.js    validation logic
```

## Run it

Download the files and open `index.html` in any browser. No installation needed.
