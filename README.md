# Singlish to Sinhala Transliteration - Playwright Automation Tests

## 📋 Project Description

This project contains automated test cases for the Singlish to Sinhala transliteration system available at [SwiftTranslator](https://www.swifttranslator.com/). The test suite is developed using **Playwright** with **TypeScript** as part of the IT3040 ITPM Assignment 1.

### Test Coverage

The automation framework includes **35 comprehensive test cases**:

- **24 Positive Functional Tests** - Validating accurate transliteration across various scenarios
- **10 Negative Functional Tests** - Testing edge cases and system robustness
- **1 UI Behavior Test** - Verifying real-time output functionality

## 🎯 Test Scope

### Positive Functional Tests Cover:
- Simple, compound, and complex sentences
- Interrogative and imperative forms
- Past, present, and future tenses
- Polite vs informal phrasing
- Daily language usage scenarios
- Mixed Singlish with English (technical terms, brands, places)
- Numbers, currency, dates, and time formats
- Abbreviations (OTP, Email, Zoom, WhatsApp)
- Slang and colloquial expressions
- Joined words and repeated words for emphasis

### Negative Functional Tests Cover:
- Empty input handling
- Special characters and punctuation
- Excessive whitespace
- Unsupported scripts (Chinese, Arabic)
- Extremely long input
- Numbers and punctuation only
- Line breaks and paragraph formatting
- Mixed valid and invalid characters

### UI Tests Cover:
- Real-time transliteration behavior
- UI responsiveness
- Output field validation

## 🔧 Prerequisites

Before running the tests, ensure you have the following installed:

- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional, for version control)

## 📦 Installation

Follow these steps to set up the project:

### 1. Navigate to the project directory

```bash
cd "d:/SLIIT/Y3S2/Assinment 1/playwright-automation"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

This will download the required browser binaries (Chromium, Firefox, WebKit).

## 🚀 Running Tests

### Run all tests

```bash
npm test
```

### Run tests in headed mode (see browser)

```bash
npm run test:headed
```

### Run all tests (all 35 test cases)

```bash
npm run test:all
```

or simply:

```bash
npm test
```

### Run tests in debug mode

```bash
npm run test:debug
```

### View test report

After running tests, view the HTML report:

```bash
npm run test:report