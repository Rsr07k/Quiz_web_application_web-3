# Quiz App

A simple Quiz Application built using HTML, CSS, and JavaScript.

## Project Overview

This project creates a quiz platform with a login page and quiz flow. Users enter credentials on the login page and are redirected to the quiz interface when validation succeeds.

## Current Progress

### Completed
- Login page UI with HTML and CSS
- Login validation logic in `script.js`
- Redirect from `index.html` to `quiz.html` after successful login
- Quiz page skeleton with a start screen, quiz container, and result box
- Question data stored in `question.json`

### In Progress
- Quiz question rendering and answer selection logic in `quiz.js`
- Score tracking and result calculation
- Feedback for correct/incorrect answers
- Smooth next-question navigation
- Improving UX for the quiz screen and restart flow

### Planned Features
- Full quiz engine with multiple question support
- Answer evaluation and scoring
- Final result display
- Retry and restart quiz behavior
- Better input validation and user messaging on login

## Technologies Used

- HTML5
- CSS3
- JavaScript

## Project Structure

```text
quizapp/
├── index.html
├── quiz.html
├── style.css
├── script.js
├── quiz.js
├── question.json
└── README.md
```

## Current Workflow

1. User opens the login page.
2. User enters name, password, date of birth, and age.
3. The app validates credentials in `script.js`.
4. If verification passes, the app loads `quiz.html`.
5. The quiz screen is ready to start the quiz.
6. Question data is available in `question.json`.

## Status

🚧 Under Development

Current Stage: Login and quiz page structure are implemented; quiz logic and results are being developed.
