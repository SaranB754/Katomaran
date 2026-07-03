# QA Testing - Tichi Login & Signup Module

Manual and automated testing suite for the Tichi web application's Login, Signup, and Forgot Password flows.

## 📋 What's Included

### 1. **Test Case Matrix** (`006QA_Login_Signup_Report_Updated.xlsx`)
- **64 test cases** covering Login, Signup, and Forgot Password
- Test types: Functional, Negative, Validation, UI/UX, Performance, Compliance
- Covers all scenarios from the QA test case images
- Status tracking: Pass, Fail, Not Executed
- Sanity column for critical smoke tests

### 2. **Defect Reports** (Same Excel)
- **13 defects** identified during exploratory testing
- Severity levels: High (10), Medium (3)
- Defect status: Open (5), Not Open (2), Failed (6)
- Root cause analysis and suggested fixes
- Linked to test cases

### 3. **QA Analysis Summary** (Same Excel)
- Overall test coverage metrics
- Pass/Fail statistics
- Release readiness assessment
- Key findings and recommendations
- Automation video link provided

## 🧪 Test Coverage

### Login Module (9 core tests)
- Valid credentials login
- Invalid password validation
- Email format validation
- Blank field validation
- Password masking & toggle
- Forgot Password flow
- Remember Me functionality
- Google Sign-In
- Session handling

### Signup Module (14+ tests)
- Valid registration
- Field validations (First Name, Email, Mobile, Password)
- Invalid email format
- Password mismatch detection
- Weak password validation
- Terms & Conditions acceptance
- Email verification flow
- Duplicate email prevention
- Password toggle visibility

### Forgot Password Module (10+ tests)
- Registered email handling
- Unregistered email error
- Invalid email format
- Reset link verification
- Password reset process
- Link expiration handling

## 📊 Test Results

| Category | Count |
|----------|-------|
| Total Test Cases | 64 |
| Test Executed | 45 |
| Pass | 24 |
| Fail | 13 |
| Not Executed | 19 |
| **Total Defects** | **13** |
| Critical (High) | 10 |
| Medium | 3 |

## 🛠️ Technology Stack

- **Manual Testing:** Exploratory & Test Case based
- **Test Environment:** Website: tichi-app-webapp-stage.web.app
- **Browser:** Chrome Desktop
- **Defect Tracking:** Excel-based logging with root cause analysis

## ✅ Sanity Test Cases (Critical Path)

These tests should run first for quick validation:
- `TC-LGN-001` - Valid login
- `TC-LGN-002` - Invalid password
- `TC-SGN-001` - Valid signup
- `TC-SGN-002` - Field validation
- `TC-SGN-003` - Duplicate handling

## 📝 How to Use

1. **Open the Excel file:** `006QA_Login_Signup_Report_Updated.xlsx`
2. **Check Test Case Matrix sheet** for detailed test scenarios
3. **Review Defect Reports sheet** for identified issues
4. **Use Sanity column** to prioritize regression testing
5. **Refer to QA Analysis Summary** for metrics

## 🔍 Defect Priority

### High Priority (10 defects)
- Email validation bypass
- Duplicate account false positives
- Session management issues
- Terms & Conditions enforcement
- Enter key submission confirmation

### Medium Priority (3 defects)
- Email verification delay on mobile
- UI/UX tab handling
- Performance concerns

## 📈 Release Readiness

**Status:** ⚠️ Not Ready for Release
- 5 critical defects still open
- Compliance issues require immediate fix
- Session handling needs review

## 👤 Test Execution Details

- **Reported By:** Saran B
- **Execution Date:** 2026-07-02
- **Test Environment:** Pre-release / Stage
- **Browser/OS:** Chrome Desktop / Windows

---

**Last Updated:** July 3, 2026  
**Format:** XLSX (Excel 2019+)  
**Sheets:** 3 (Test Case Matrix, Defect Reports, QA Analysis Summary)
