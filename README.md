# DFD Automation

## Overview
DFD Automation is a Playwright-based automation project designed to facilitate end-to-end testing of web applications. This project utilizes Playwright's powerful API to interact with browsers and perform automated testing scenarios.

## Project Structure
- **src/tests**: Contains the Playwright test specifications.
- **src/pages**: Contains page objects that encapsulate interactions with specific pages.
- **src/utils**: Contains utility functions for common tasks.

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd dfd-automation
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Run the tests:
   ```
   npx playwright test
   ```

## Usage Guidelines
- Add your test scenarios in the `src/tests` directory.
- Define page interactions in the `src/pages` directory.
- Utilize helper functions from the `src/utils` directory as needed.

## License
This project is licensed under the MIT License.