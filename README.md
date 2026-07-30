# React Calculator

A production-quality calculator built with **React 19** and **Vite**, designed to demonstrate a professional CI/CD pipeline with GitHub Actions and SonarQube.

---

## Features

- Addition, subtraction, multiplication, division
- Percentage calculations
- Decimal numbers
- Positive / negative number toggling
- Backspace, Clear (C), All Clear (AC)
- Responsive layout for desktop and mobile
- Error handling (divide by zero, invalid input)

---

## Project Structure

```
src/
 ├── components/
 │    ├── Calculator.jsx   # Root component (composition)
 │    ├── Display.jsx      # Display area
 │    ├── Button.jsx       # Single reusable button
 │    └── Keypad.jsx       # Button grid layout
 │
 ├── hooks/
 │    └── useCalculator.js # All calculator state & logic
 │
 ├── utils/
 │    └── calculator.js    # Pure arithmetic utility functions
 │
 ├── styles/
 │    └── calculator.css   # All styles (no external UI library)
 │
 ├── App.jsx
 ├── main.jsx
 └── setupTests.js
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

Output is in the `dist/` folder.

### Preview production build

```bash
npm run preview
```

---

## Testing

### Run all tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

### Generate coverage report

```bash
npm run coverage
```

Coverage reports are saved to `./coverage/`. Open `./coverage/index.html` in a browser for the HTML report.

Coverage thresholds are enforced at **95%** for lines, functions, branches, and statements.

---

## Linting

```bash
npm run lint
```

---

## CI/CD

This project is designed for integration with GitHub Actions and SonarQube.

### SonarQube

The project generates an LCOV coverage report at `./coverage/lcov.info`. Configure your `sonar-project.properties`:

```properties
sonar.projectKey=react-calculator
sonar.sources=src
sonar.exclusions=src/**/*.test.jsx,src/**/*.test.js,src/setupTests.js,src/main.jsx
sonar.javascript.lcov.reportPaths=coverage/lcov.info
```

---

## Architecture Notes

- **Pure utility functions** (`src/utils/calculator.js`) — no side effects, fully unit-tested
- **Custom hook** (`useCalculator`) — encapsulates all state transitions
- **Components** — purely presentational, receive data and callbacks via props
- Sequential (left-to-right) operator evaluation — consistent with standard calculator behaviour

---

## License

MIT
