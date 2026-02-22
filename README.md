# Greeting Web Application

A modern React greeting app with label, text input, Greet button, and dynamic greeting display. Includes three random background animations (confetti, party popper, glowing burst) on each button click.

## Features

- **Enter Your Name** label
- Text input with placeholder "Type your name here"
- **Greet** button
- Dynamic greeting display: "Hello, [name]!" below the button
- Three random background animations on each Greet click:
  - Confetti
  - Party popper (particles burst)
  - Glowing burst (radial gradient)
- Animations clear properly and don't overlap
- Centered, attractive UI with dark gradient theme

## Commands

### Run development server (see the app in the browser)

```bash
npm run dev
```

Then open http://localhost:5173

### Build for production

```bash
npm run build
```

### Preview production build locally

```bash
npm run preview
```

Then open the URL shown (e.g. http://localhost:4173)

### Run tests

```bash
npm test
```

## Project structure

```
greeting 1/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── App.test.jsx
│   ├── index.css
│   ├── test/
│   │   └── setup.js
│   └── animations/
│       ├── index.js
│       ├── confetti.js
│       ├── partyPopper.js
│       └── glowingBurst.js
└── README.md
```
