# AI Collect Platform - Comprehensive Test Plan

## Application Overview

AI Collect is a web-based platform that provides user authentication and data collection capabilities. The application features:
- User authentication system with login/logout functionality
- Password recovery system
- Form validation
- User session management

## Test Scenarios

### 1. Authentication

#### 1.1 Valid Login
**Steps:**
1. Navigate to http://ai-collect-dev.wadhwaniai.org/
2. Wait for the logo to be visible
3. Enter valid username in the email field
4. Enter valid password in the password field
5. Click the "Sign in" button

**Expected Results:**
- User successfully logs into the system
- User is redirected to the dashboard
- All dashboard elements are properly loaded

#### 1.2 Invalid Login - Inactive User
**Steps:**
1. Navigate to http://ai-collect-dev.wadhwaniai.org/
2. Wait for the logo to be visible
3. Enter inactive user credentials
4. Enter password
5. Click the "Sign in" button

**Expected Results:**
- Login attempt fails
- Error message "Inactive User" is displayed
- User remains on login page

#### 1.3 Blank Login Validation
**Steps:**
1. Navigate to http://ai-collect-dev.wadhwaniai.org/
2. Wait for the logo to be visible
3. Leave email field empty
4. Leave password field empty
5. Click the "Sign in" button

**Expected Results:**
- Form validation triggers
- "Username is required" error message appears
- "Password is required" error message appears
- Login is prevented

#### 1.4 Logout Function
**Steps:**
1. Ensure user is logged in
2. Click on the Person icon
3. Hover over "Cancel" button
4. Hover over "Yes, Sign Out" button
5. Click "Yes, Sign Out" button

**Expected Results:**
- User is successfully logged out
- Session is terminated
- User is redirected to login page

### 2. Password Recovery

#### 2.1 Forgot Password Flow
**Steps:**
1. Navigate to login page
2. Click "Forgot Password?" link
3. Verify redirection to forgot password page
4. Enter registered email
5. Submit password reset request

**Expected Results:**
- User is redirected to forgot password page
- Form accepts email input
- System sends password reset instructions
- Confirmation message is displayed

### 3. Form Validation

#### 3.1 Email Field Validation
**Steps:**
1. Navigate to login page
2. Enter invalid email formats:
   - Empty string
   - Without @ symbol
   - Without domain
   - Special characters
3. Attempt to submit form

**Expected Results:**
- Appropriate validation messages appear
- Form submission is prevented
- Error messages are clear and helpful

#### 3.2 Password Field Validation
**Steps:**
1. Navigate to login page
2. Test password field with:
   - Empty string
   - Very short password
   - Very long password
3. Attempt to submit form

**Expected Results:**
- Password field validates input
- Appropriate error messages display
- Form submission is prevented for invalid inputs

### 4. Security Testing

#### 4.1 Session Management
**Steps:**
1. Login successfully
2. Open new tab with application URL
3. Close original tab
4. Attempt to use application in new tab

**Expected Results:**
- Session persists across tabs
- Security tokens are properly managed
- User remains authenticated

#### 4.2 Brute Force Protection
**Steps:**
1. Attempt multiple failed logins with same credentials
2. Monitor system response

**Expected Results:**
- System implements rate limiting
- Account protection measures activate
- User is notified of multiple failed attempts

## Test Environment Requirements

- Modern web browser (Chrome, Firefox, Safari)
- Test accounts with different permission levels
- Network access to http://ai-collect-dev.wadhwaniai.org/
- Clean browser state (no cached credentials)

## Test Data Requirements

1. Valid user credentials
2. Inactive user credentials
3. Non-existent user credentials
4. Various invalid email formats
5. Various invalid password formats

## Success Criteria

1. All test cases execute without errors
2. System properly validates all inputs
3. Error messages are clear and actionable
4. Security measures function as expected
5. Session management works consistently