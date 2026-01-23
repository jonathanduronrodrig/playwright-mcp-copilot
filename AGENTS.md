# Using Specialized Testing Agents

This document explains how to use the three specialized agents in your Playwright testing framework and provides practical examples.

## Overview

The project includes three specialized agents that work together to manage your Playwright test suite:

| Agent | Purpose | Use Case |
|-------|---------|----------|
| **Test Creator** | Generate new test cases | Creating tests for new features |
| **Test Data** | Create test data & fixtures | Setting up test data for scenarios |
| **Test Healer** | Fix failing tests | Maintenance and debugging |

---

## How to Use Agents in GitHub Copilot

### Basic Syntax

```
@agent-name [your request describing what you need]
```

### Example

```
@test-creator Create comprehensive login tests for LoginPage with 4 test scenarios
```

---

## 🧪 Test Creator Agent

### Purpose
Creates new Playwright test cases using existing Page Objects following the POM pattern.

### When to Use
- ✅ Creating tests for new features
- ✅ Adding test coverage for existing functionality
- ✅ Building comprehensive test suites
- ✅ Implementing test scenarios from requirements

### How to Request

**Clear and Specific:**
```
@test-creator Create login tests based on LoginPage.ts with these scenarios:
1. Successful login with valid credentials (standard_user/secret_sauce)
2. Failed login with invalid credentials
3. Empty field validation
4. Partial field validation (username only)

Use the AAA pattern, proper TypeScript typing, and ensure all tests pass.
```

**Simple:**
```
@test-creator Create comprehensive tests for LoginPage.ts
```

**Targeted:**
```
@test-creator Create a test for successful login only, following the AAA pattern
```

### What the Agent Does
1. Reviews the existing Page Object (e.g., `LoginPage.ts`)
2. Explores the application to understand behavior
3. Creates test file in `tests/` directory
4. Writes clear, descriptive test cases
5. Runs tests to ensure they pass
6. Fixes any failures and documents the code

### Example Output

**Request:**
```
@test-creator Create login tests for LoginPage.ts with scenarios for valid login, 
invalid credentials, and empty field validation
```

**Generated File:** `tests/login.spec.ts`
```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('SauceDemo Login Functionality', () => {
    
    test('should successfully login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        
        // Arrange
        await loginPage.goto();
        
        // Act
        await loginPage.login('standard_user', 'secret_sauce');
        
        // Assert
        await expect(page.locator('.inventory_list')).toBeVisible();
    });

    test('should display error for invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        
        // Arrange
        await loginPage.goto();
        
        // Act
        await loginPage.login('invalid_user', 'wrong_pass');
        
        // Assert
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('do not match');
    });

    test('should validate empty fields', async ({ page }) => {
        const loginPage = new LoginPage(page);
        
        // Arrange
        await loginPage.goto();
        
        // Act
        await loginPage.loginButton.click();
        
        // Assert
        await expect(loginPage.errorMessage).toBeVisible();
    });
});
```

### Best Practices When Using Test Creator

1. **Reference Existing Patterns**
   ```
   @test-creator Create inventory tests similar to the login tests pattern in tests/login.spec.ts
   ```

2. **Be Specific About Scenarios**
   ```
   @test-creator Create checkout tests with these scenarios:
   - Complete checkout with valid data
   - Validation errors for empty fields
   - Order confirmation
   ```

3. **Request Proper Structure**
   ```
   @test-creator Create ProductDetailsPage tests with proper AAA pattern and detailed comments
   ```

4. **Verify Results**
   - Review generated code quality
   - Check if tests pass
   - Ask for adjustments if needed

---

## 📊 Test Data Creator Agent

### Purpose
Generates test data fixtures, factories, and datasets for your tests.

### When to Use
- ✅ Setting up test data for new test scenarios
- ✅ Creating edge case test data
- ✅ Building reusable data factories
- ✅ Supporting multiple test cases with consistent data

### How to Request

**Specific Fixtures:**
```
@test-data Create a users.json fixture in tests/fixtures/ with:
- Valid standard users
- Invalid credentials
- Locked out user
- Problem user
Include at least 5 different scenarios
```

**Data Factory:**
```
@test-data Create a data factory in utils/testData.ts for generating random user credentials
with valid and invalid formats
```

**Multiple Data Sets:**
```
@test-data Create test data fixtures for:
1. User credentials (valid, invalid, edge cases)
2. Product information (product names, prices, descriptions)
3. Checkout data (addresses, payment info validation)
```

### Example Output

**Request:**
```
@test-data Create a credentials.json fixture with valid and invalid login scenarios 
for SauceDemo
```

**Generated File:** `tests/fixtures/credentials.json`
```json
{
  "validCredentials": [
    {
      "username": "standard_user",
      "password": "secret_sauce",
      "userType": "standard",
      "description": "Standard user with all permissions"
    },
    {
      "username": "problem_user",
      "password": "secret_sauce",
      "userType": "problem",
      "description": "User that experiences glitches"
    }
  ],
  "invalidCredentials": [
    {
      "username": "invalid_user",
      "password": "wrong_password",
      "description": "Non-existent user"
    },
    {
      "username": "standard_user",
      "password": "wrong_password",
      "description": "Correct username, wrong password"
    },
    {
      "username": "",
      "password": "secret_sauce",
      "description": "Empty username"
    }
  ],
  "edgeCases": [
    {
      "username": "standard_user ",
      "password": "secret_sauce",
      "description": "Username with trailing space"
    },
    {
      "username": "STANDARD_USER",
      "password": "secret_sauce",
      "description": "Uppercase username"
    }
  ]
}
```

**Generated File:** `utils/testData.ts`
```typescript
import credentials from '../tests/fixtures/credentials.json';

export const testCredentials = {
  valid: credentials.validCredentials,
  invalid: credentials.invalidCredentials,
  edges: credentials.edgeCases,
};

export function getValidCredential(type: string) {
  return credentials.validCredentials.find(c => c.userType === type);
}

export function getInvalidCredential(index: number) {
  return credentials.invalidCredentials[index];
}
```

### Usage in Tests

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testCredentials } from '../utils/testData';

test('login with various valid users', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  for (const user of testCredentials.valid) {
    await loginPage.goto();
    await loginPage.login(user.username, user.password);
    await expect(page.locator('.inventory_list')).toBeVisible();
  }
});
```

### Best Practices When Using Test Data Creator

1. **Request Both Valid and Invalid Data**
   ```
   @test-data Create checkout data with valid address formats and invalid edge cases
   ```

2. **Specify Data Scope**
   ```
   @test-data Create product fixtures with at least 10 different products including
   different price ranges and categories
   ```

3. **Request Clear Documentation**
   ```
   @test-data Create a user data factory with documentation on how to use it in tests
   ```

---

## 🔧 Test Healer Agent

### Purpose
Fixes failing tests, updates selectors, and improves test reliability.

### When to Use
- ✅ Tests are failing due to UI changes
- ✅ Selectors are broken or outdated
- ✅ Need to optimize flaky tests
- ✅ Improve test maintainability
- ✅ Update locators after application changes

### How to Request

**General Fix:**
```
@test-healer The login tests in tests/login.spec.ts are failing. 
Please explore the application and fix all broken tests.
```

**Specific Issue:**
```
@test-healer The LoginPage selectors are failing because the website updated.
Please find the correct selectors using role-based locators and fix the Page Object.
```

**Performance Issues:**
```
@test-healer The checkout tests are timing out. Optimize the tests by removing
unnecessary waits and using proper auto-retrying assertions.
```

**Multiple Files:**
```
@test-healer Multiple tests are failing. Please:
1. Identify which tests are failing
2. Find the root causes
3. Update Page Objects with correct selectors
4. Fix all failing tests
5. Verify all tests pass
```

### Example Scenario

**Problem:**
You run tests and get errors like:
```
Error: locator.click: Target page, context or browser has been closed
```

**Request:**
```
@test-healer The login tests in tests/login.spec.ts are failing with selector errors.
Please explore saucedemo.com, find the correct selectors, update LoginPage.ts,
and fix all failing tests.
```

**What the Agent Does:**
1. Runs the failing tests
2. Identifies the error: "locator not found"
3. Navigates to saucedemo.com to inspect the page
4. Finds the correct selectors using role-based approach
5. Updates `pages/LoginPage.ts` with new locators
6. Fixes the failing tests
7. Re-runs tests to verify all pass
8. Documents what was fixed

**Before Fix (Broken):**
```typescript
// Old broken selector
this.usernameInput = page.locator('#user-name'); // Page structure changed
```

**After Fix:**
```typescript
// Updated with role-based locator
this.usernameInput = page.getByPlaceholder('Username');
```

### Best Practices When Using Test Healer

1. **Run Tests First**
   ```
   @test-healer Run the tests in tests/add-to-cart.spec.ts and fix any failures
   ```

2. **Provide Context**
   ```
   @test-healer The checkout selector changed on saucedemo.com. 
   Please update CheckoutPage.ts and fix all related tests.
   ```

3. **Request Documentation**
   ```
   @test-healer Fix the failing tests and document what was wrong and how you fixed it
   ```

---

## 🔄 Using Agents Together

### Complete Workflow Example: Adding a New Feature Test

**Step 1: Create Test Data**
```
@test-data Create checkout form test data including:
- Valid addresses (US and international)
- Invalid formats (missing fields, invalid zip codes)
- Edge cases (special characters, very long names)
Save to tests/fixtures/checkout.json
```

**Step 2: Create Page Object** (Manual - if not already created)
```typescript
// Create pages/CheckoutPage.ts manually or request the agent
```

**Step 3: Create Tests**
```
@test-creator Create comprehensive checkout tests based on CheckoutPage.ts
using the test data from tests/fixtures/checkout.json.
Include tests for:
- Happy path: complete checkout
- Validation errors: missing fields
- Edge cases: special characters
```

**Step 4: Fix Issues**
```
@test-healer Run the checkout tests and fix any failing tests.
Ensure all tests pass on all browsers.
```

### Another Workflow: Maintaining Tests After UI Changes

**Step 1: Identify Failures**
```
Tests are failing in tests/login.spec.ts and tests/inventory.spec.ts
```

**Step 2: Heal Tests**
```
@test-healer The SauceDemo website UI has been updated. 
Please fix all failing tests in tests/login.spec.ts and tests/inventory.spec.ts
by updating the page objects with new selectors.
```

**Step 3: Verify**
Run tests manually to confirm all pass.

---

## Common Patterns and Examples

### Pattern 1: Creating Tests for New Page

```
@test-creator Create comprehensive tests for CartPage.ts including:
- Add items to cart
- Remove items from cart
- Update quantities
- Verify totals

Ensure proper TypeScript typing and all tests pass.
```

### Pattern 2: Adding Edge Case Data

```
@test-data Add edge case test data to tests/fixtures/checkout.json for:
- Postal codes with various formats
- Names with special characters
- Very long addresses
- Different country formats
```

### Pattern 3: Fixing Flaky Tests

```
@test-healer The tests in tests/product-details.spec.ts are flaky.
Please:
1. Replace hardcoded timeouts with auto-retrying assertions
2. Update any broken selectors
3. Add proper wait conditions
4. Document the changes
```

---

## Tips for Best Results

### Be Clear and Specific
❌ Bad: "Fix the tests"
✅ Good: "Fix the failing tests in tests/checkout.spec.ts by updating the selectors in pages/CheckoutPage.ts to use role-based locators"

### Reference Existing Code
❌ Bad: "Create a test"
✅ Good: "Create a test similar to the pattern used in tests/login.spec.ts"

### Provide Context
❌ Bad: "Create checkout data"
✅ Good: "Create checkout form test data including valid and invalid addresses for testing form validation"

### Review Output
- Always review generated code
- Run tests to verify they pass
- Ask for adjustments if needed

### Document Changes
Keep track of what each agent creates for future reference and maintenance.

---

## Troubleshooting

### Agent Isn't Available
Make sure the agent configuration files exist in `ai/agents/`:
- `test-creator-agent.md`
- `test-data-agent.md`
- `test-healer-agent.md`

### Tests Still Failing After Agent Fixes
1. Run tests manually to see detailed errors
2. Provide more context to the agent
3. Ask the agent to explore the application again
4. Request more detailed explanations

### Agent Creates Code with Issues
1. Point out the specific issues
2. Ask for refinements
3. Reference working examples from the codebase
4. Request detailed explanations of changes

---

## Quick Reference

### Test Creator
```
@test-creator Create [feature] tests for [PageObject].ts with [number] scenarios
```

### Test Data
```
@test-data Create [type] test data in tests/fixtures/[filename].json with [examples]
```

### Test Healer
```
@test-healer Fix failing tests in [files] by [specific action]
```

---

## Next Steps

1. **Use agents** to create your first test suite
2. **Review output** and provide feedback
3. **Run tests** to ensure everything works
4. **Document** your testing patterns for future reference
5. **Iterate** as you add more features

Happy testing! 🚀
