# Playwright Testing Framework Setup Prompt

## Objective
Set up a comprehensive Playwright testing framework for SauceDemo (https://www.saucedemo.com/) following enterprise-level best practices and Page Object Model (POM) architecture.

## Website Under Test
- **URL:** https://www.saucedemo.com/
- **Type:** E-commerce demo application
- **Key Features:** Login, Product Inventory, Product Details, Shopping Cart, Checkout

## Framework Architecture & Structure

### Project Organization
```
playwright-mcp-copilot/
├── pages/                    # Page Object Models
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── ProductDetailsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/                    # Test specifications
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   ├── product-details.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── utils/                    # Shared utilities
│   ├── auth.ts              # Centralized login utility
│   ├── testHelpers.ts       # Common helper functions
│   └── testData.ts          # Test data and fixtures
├── fixtures/                # Test data fixtures
│   ├── users.json
│   ├── products.json
│   └── credentials.json
├── playwright.config.ts     # Playwright configuration
├── copilot_instructions.md  # Agent instructions
├── AGENTS.md               # Specialized agents guide
└── README.md               # Project documentation
```

## Best Practices to Follow

### Locator Strategy
- ✅ **Primary:** Use role-based locators (`getByRole`, `getByLabel`, `getByPlaceholder`)
- ✅ **Secondary:** Use user-facing attributes (`getByText`, `getByAltText`)
- ✅ **Fallback:** Use data-test attributes (`locator('[data-test="..."]')`)
- ❌ **Avoid:** CSS selectors, XPath (unless absolutely necessary)

### Assertion Strategy
- ✅ Use auto-retrying assertions without explicit waits
- ✅ Leverage Playwright's built-in auto-waiting
- ✅ Use specific assertions (e.g., `toBeVisible()`, `toHaveText()`)
- ❌ Avoid hardcoded `sleep()` or `setTimeout()` calls

### Test Structure
- ✅ Descriptive test names that clearly state what is being tested
- ✅ Arrange-Act-Assert (AAA) pattern for test organization
- ✅ Single responsibility per test (one assertion per concept)
- ✅ Proper setup and teardown using `beforeEach()` and `afterEach()`
- ✅ Detailed comments explaining complex test logic

### Page Object Model (POM)
- ✅ One page object per page/component
- ✅ Page objects contain locators and methods
- ✅ No test logic in page objects
- ✅ Reusable methods for common actions
- ✅ Proper TypeScript typing for all methods and properties

### Authentication & Preconditions
- ✅ Centralized login utility in `utils/auth.ts`
- ✅ Use login as a precondition for tests that require authentication
- ✅ Avoid repeating login logic across multiple tests
- ✅ Support multiple user types (standard_user, problem_user, etc.)

## Framework Components

### 1. Page Objects
Each page object should include:
- Constructor with `Page` parameter
- Locators for all interactive elements
- Methods for user interactions (click, fill, submit, etc.)
- Methods for verifications (visibility, text content, etc.)
- Navigation methods (`goto()`)

### 2. Tests
Each test file should include:
- Descriptive test suite using `test.describe()`
- Clear test names explaining the scenario
- `beforeEach()` hook for test setup (login as precondition)
- Arranged steps: Setup → Act → Assert
- Proper error handling and reporting

### 3. Utilities
Create reusable utilities for:
- **auth.ts** - Login functionality for preconditions
- **testHelpers.ts** - Common functions (waits, retries, etc.)
- **testData.ts** - Test data creation and management

### 4. Test Configuration
- **browsers:** Chromium, Firefox, WebKit
- **mode:** Parallel execution
- **retries:** 1 retry for flaky tests
- **timeout:** 30 seconds per test
- **trace:** On for failed tests

## Test Scenarios to Implement

### 1. Authentication Tests
- ✅ Successful login with valid credentials
- ✅ Failed login with invalid credentials
- ✅ Error message validation
- ✅ Credential persistence verification

### 2. Inventory/Products Tests
- ✅ Display all products
- ✅ Product sorting (A to Z, Z to A, Low to High, High to Low)
- ✅ Product filtering
- ✅ Product information accuracy

### 3. Product Details Tests
- ✅ Navigate to product details
- ✅ Display correct product information
- ✅ Verify product images
- ✅ Verify product price and description

### 4. Shopping Cart Tests
- ✅ Add single product to cart
- ✅ Add multiple products to cart
- ✅ Remove product from cart
- ✅ Update product quantity
- ✅ Cart total calculation
- ✅ Cart persistence

### 5. Checkout Tests
- ✅ Proceed to checkout
- ✅ Fill checkout information (first name, last name, postal code)
- ✅ Validate required fields
- ✅ Complete purchase
- ✅ Order confirmation

### 6. Negative/Edge Case Tests
- ✅ Invalid form submissions
- ✅ Boundary value testing
- ✅ Empty cart checkout attempt
- ✅ Special characters in input fields

## Expected Outcomes

### Code Quality
- ✅ All tests follow POM pattern
- ✅ No code duplication
- ✅ Proper TypeScript typing throughout
- ✅ Clean, readable, maintainable code
- ✅ Comprehensive documentation

### Test Coverage
- ✅ Minimum 50+ test cases
- ✅ Coverage of happy paths and error scenarios
- ✅ Cross-browser compatibility tests
- ✅ All critical user journeys covered

### Test Results
- ✅ All tests passing consistently
- ✅ No flaky tests
- ✅ Fast execution (< 30 seconds per test)
- ✅ Clear, actionable failure messages

### Reporting
- ✅ HTML test reports
- ✅ Screenshot capture on failures
- ✅ Video recording of test execution
- ✅ Detailed trace files for debugging

## Deliverables

1. **Framework Setup**
   - Complete directory structure
   - All page objects created
   - All test files implemented
   - Utilities and helpers in place

2. **Documentation**
   - README with setup instructions
   - Page object documentation
   - Test scenario descriptions
   - Best practices guide

3. **CI/CD Ready**
   - Playwright config optimized
   - GitHub Actions workflow (optional)
   - Report generation setup
   - Environment configuration

4. **Extensible Architecture**
   - Easy to add new page objects
   - Simple to add new tests
   - Reusable utilities
   - Clear patterns for future development

## Execution Instructions

When implementing this framework:

1. **Navigate and Explore** - Use Playwright MCP to explore saucedemo.com
2. **Create Page Objects** - Build POM classes for each page
3. **Implement Tests** - Write test cases following the structure above
4. **Use Utilities** - Leverage centralized login and helper functions
5. **Verify & Iterate** - Run tests and fix until all pass
6. **Document** - Update README and code comments
7. **Organize** - Ensure all files are in proper directories

## Acceptance Criteria

- ✅ Framework follows all specified best practices
- ✅ All tests are passing
- ✅ Code is properly typed and documented
- ✅ Page Object Model pattern is consistently applied
- ✅ Tests are maintainable and extensible
- ✅ Framework is ready for CI/CD integration
- ✅ Clear examples for adding new tests
- ✅ All deliverables are complete

---

**Note:** Follow the `copilot_instructions.md` guidelines throughout implementation. Run tests after each phase to ensure quality and catch issues early.