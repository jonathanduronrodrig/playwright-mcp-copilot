# Playwright MCP Copilot Practical Guide

Welcome! This project is a practical guide for new learners to use the **Model Context Protocol (MCP)** and **GitHub Copilot** with **Playwright** for end-to-end web testing. Here's the complete Slalom loop [page](https://loop.cloud.microsoft/p/eyJ3Ijp7InUiOiJodHRwczovL3R3b2RlZ3JlZXMxLnNoYXJlcG9pbnQuY29tLz9uYXY9Y3owbE1rWW1aRDFpSVVSMkxYUjNaRGwxYTFWdE9WTjFXR1J3WlVWT2RYcDRUWEJKWlc1NVVEVkVjWFk1VldwcE5YSnBOR1k1ZFdjMlZYRjBka0ZSY2tKUUxVNW1MVWRwTUhJbVpqMHdNVUpIU1VSTk4xSlRTVFpYVjFneVQxaGFOVVZhTTFCRFNWWmFOVTVTU2tGVEptTTlKbVpzZFdsa1BURSUzRCIsInIiOmZhbHNlfSwicCI6eyJ1IjoiaHR0cHM6Ly90d29kZWdyZWVzMS5zaGFyZXBvaW50LmNvbS86Zmw6L3IvY29udGVudHN0b3JhZ2UvQ1NQX2MxYWRmZjBlLTZlZGYtNDk5MS1iZDRhLWU1ZGRhNWUxMGRiYi9Eb2N1bWVudCUyMExpYnJhcnkvTG9vcEFwcERhdGEvVW50aXRsZWQubG9vcD9kPXcxMjI3YzZhMWI2MjM0ZWJmOWYzYTZjYTM4MmRmNjk4OSZjc2Y9MSZ3ZWI9MSZuYXY9Y3owbE1rWmpiMjUwWlc1MGMzUnZjbUZuWlNVeVJrTlRVRjlqTVdGa1ptWXdaUzAyWldSbUxUUTVPVEV0WW1RMFlTMWxOV1JrWVRWbE1UQmtZbUltWkQxaUlVUjJMWFIzWkRsMWExVnRPVk4xV0dSd1pVVk9kWHA0VFhCSlpXNTVVRFZFY1hZNVZXcHBOWEpwTkdZNWRXYzJWWEYwZGtGUmNrSlFMVTVtTFVkcE1ISW1aajB3TVVKSFNVUk5OMVpDV1ZsVVVrVkpOVmRZTlVoS05rOVVUVlZQUWs0Mk1rMUtKbU05SlRKR0ptWnNkV2xrUFRFbVlUMU1iMjl3UVhCd0puQTlKVFF3Wm14MWFXUjRKVEpHYkc5dmNDMXdZV2RsTFdOdmJuUmhhVzVsY2laNFBTVTNRaVV5TW5jbE1qSWxNMEVsTWpKVU1GSlVWVWg0TUdReU9XdGFWMlI1V2xkV2VrMVROWHBoUjBaNVdsaENkbUZYTlRCTWJVNTJZbGg0YVVsVlVqSk1XRkl6V2tSc01XRXhWblJQVms0eFYwZFNkMXBWVms5a1dIQTBWRmhDU2xwWE5UVlZSRlpGWTFoWk5WWlhjSEJPV0Vwd1RrZFpOV1JYWXpKV1dFWXdaR3RHVW1OclNsRk1WVFZ0VEZWa2NFMUlTamhOUkVaRFVqQnNSVlJVWkZOVk1Hc3lWakZrV1Uxck9WbFhhbFpHVjJwT1VWRXdiRmRYYWxaUFZXdHdRbFYzSlRORUpUTkVKVEl5SlRKREpUSXlhU1V5TWlVelFTVXlNbVprTjJSbE5tWTJMVEkzTVdVdE5EWmxOaTFoWm1Jd0xUZzVaRGhtTkRGaU9UbGpZaVV5TWlVM1JBJTNEJTNEIiwiciI6ZmFsc2V9LCJpIjp7ImkiOiJmZDdkZTZmNi0yNzFlLTQ2ZTYtYWZiMC04OWQ4ZjQxYjk5Y2IifX0%3D?podId=T0RTUHx0d29kZWdyZWVzMS5zaGFyZXBvaW50LmNvbXxiIUR2LXR3ZDl1a1VtOVN1WGRwZUVOdXp4TXBJZW55UDVEcXY5VWppNXJpNGY5dWc2VXF0dkFRckJQLU5mLUdpMHJ8MDFCR0lETTdSU0k2V1dYMk9YWjVFWjNQQ0lWWjVOUkpBUw%3D%3D) with all the details and the step-to-step guide. 

---

## Table of Contents

- [Project Setup](#project-setup)
- [Project Structure (Page Object Model)](#project-structure-page-object-model)
- [Configuring MCP and Copilot in VS Code](#configuring-mcp-and-copilot-in-vs-code)
- [Prompt Examples for Test Creation & Improvement](#prompt-examples-for-test-creation--improvement)
- [How to Use This Project as a Practical Guide](#how-to-use-this-project-as-a-practical-guide)
- [Step-by-step example](#step-by-step-example)
- [Tips for Using MCP and Copilot](#tips-for-using-mcp-and-copilot)

---

## Project Setup

1. **Initialize a new Node.js project:**
    ```sh
    npm init -y
    ```

2. **Install Playwright:**
    ```sh
    npm install --save-dev playwright
    ```

3. **Install Playwright Test Generator (optional):**
    ```sh
    npx playwright codegen
    ```

4. **Install MCP (Model Context Protocol) support:**
    - Add the following to your `.vscode/settings.json`:
        ```jsonc
        "mcp": {
            "servers": {
                "playwright": {
                    "command": "npx",
                    "args": [
                        "@playwright/mcp@latest"
                    ]
                }
            }
        }
        ```
    - Or run:
        ```sh
        npx @playwright/mcp@latest
        ```

---

## Project Structure (Page Object Model)

A recommended structure for scalable Playwright projects using the Page Object Model (POM):

```
playwright-mcp-copilot/
│
├── tests/
│   └── example.spec.js
│
├── pages/
│   └── HomePage.js
│   └── LoginPage.js
│
├── utils/
│   └── testHelpers.js
│
├── package.json
├── playwright.config.js
└── README.md
```

- **pages/**: Page Object classes for each page/section.
- **tests/**: Test files importing and using Page Objects.
- **utils/**: Helper functions/utilities.

---

## Configuring MCP and Copilot in VS Code

1. **Install the GitHub Copilot extension** from the VS Code Marketplace.
2. **Enable MCP** by ensuring your `.vscode/settings.json` contains the MCP server configuration (see above).
3. **Restart VS Code** to activate extensions and MCP integration.
4. **Use Copilot** by starting to write code or test cases—Copilot will suggest completions.

---

## Prompt Examples for Test Case Creation & Improvement

### Test Case Creation

- "Generate a Playwright test that logs in to the website and verifies the dashboard loads."
- "Create a Page Object for the Login page with methods to fill username and password."
- "Write a test that checks if the logout button is visible after login."

### Test Case Improvement

- "Refactor this test to use the Page Object Model."
- "Add negative test cases for invalid login credentials."
- "Suggest assertions to verify the user profile page loads correctly."

---

## What Can Be Tested and Done

- **End-to-end flows**: Login, registration, checkout, etc.
- **UI validations**: Element visibility, text content, CSS properties.
- **API interactions**: Mocking/faking backend responses.
- **Accessibility checks**: Using Playwright's accessibility snapshot.
- **Cross-browser testing**: Chromium, Firefox, WebKit.

---

## Tips for Using MCP and Copilot

- **MCP** helps you generate, understand, and improve test cases by providing context-aware suggestions.
- **Copilot** can autocomplete test steps, generate assertions, and refactor code.
- **Use Page Objects** to keep your tests maintainable and reusable.
- **Leverage Copilot for repetitive tasks** like selectors, assertions, and setup/teardown logic.

## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [GitHub Copilot Documentation](https://docs.github.com/en/copilot)
- [QE Playwright + MCP + Copilot Guide](https://twodegrees1.sharepoint.com/:fl:/r/contentstorage/CSP_c1adff0e-6edf-4991-bd4a-e5dda5e10dbb/Document%20Library/LoopAppData/Playwright%20+%20MCP%20+%20GitHub%20Copilot%20practical%20guide.loop?d=w1227c6a1b6234ebf9f3a6ca382df6989&csf=1&web=1&e=Fub0mA&nav=cz0lMkZjb250ZW50c3RvcmFnZSUyRkNTUF9jMWFkZmYwZS02ZWRmLTQ5OTEtYmQ0YS1lNWRkYTVlMTBkYmImZD1iJTIxRHYtdHdkOXVrVW05U3VYZHBlRU51enhNcEllbnlQNURxdjlVamk1cmk0Zjl1ZzZVcXR2QVFyQlAtTmYtR2kwciZmPTAxQkdJRE03VkJZWVRSRUk1V1g1SEo2T1RNVU9CTjYyTUomYz0lMkYmYT1Mb29wQXBwJnA9JTQwZmx1aWR4JTJGbG9vcC1wYWdlLWNvbnRhaW5lciZ4PSU3QiUyMnclMjIlM0ElMjJUMFJUVUh4MGQyOWtaV2R5WldWek1TNXphR0Z5WlhCdmFXNTBMbU52Ylh4aUlVUjJMWFIzWkRsMWExVnRPVk4xV0dSd1pVVk9kWHA0VFhCSlpXNTVVRFZFY1hZNVZXcHBOWEpwTkdZNWRXYzJWWEYwZGtGUmNrSlFMVTVtTFVkcE1ISjhNREZDUjBsRVRUZFNVMGsyVjFkWU1rOVlXalZGV2pOUVEwbFdXalZPVWtwQlV3JTNEJTNEJTIyJTJDJTIyaSUyMiUzQSUyMmZkN2RlNmY2LTI3MWUtNDZlNi1hZmIwLTg5ZDhmNDFiOTljYiUyMiU3RA%3D%3D)
