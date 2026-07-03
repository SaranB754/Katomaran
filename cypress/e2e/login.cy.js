/// <reference types="cypress" />

/**
 * Tichi Application — Login Functionality Automation Suite
 * Target: https://tichi-app-webapp-stage.web.app/login
 *
 * The login flow is two-step:
 * 1. Enter email and click Continue
 * 2. Enter password and click Login
 */

describe('Tichi — Login Functionality', () => {
  let users;

  before(() => {
    cy.fixture('users').then((data) => {
      users = data;
    });
  });

  beforeEach(() => {
    cy.openLoginPage();
  });

  it('TC-LGN-001: should display all core login page elements', () => {
    cy.contains('Sign in to Tichi').should('be.visible');
    cy.contains('Find your dream job or the perfect hire').should('be.visible');
    cy.get('#email').should('be.visible');
    cy.contains('button', 'Continue').should('be.visible').and('be.enabled');

    cy.proceedToPasswordStep(users.validUser.email);
    cy.get('#password').should('be.visible');
    cy.contains('button', 'Login').should('be.visible').and('be.enabled');
    cy.contains('Forgot Password?').should('be.visible');
  });

  it('TC-LGN-002: should log in successfully with valid credentials', () => {
    cy.proceedToPasswordStep(users.validUser.email);
    cy.get('#password').clear().type(users.validUser.password, { delay: 30 });
    cy.contains('button', 'Login').click({ force: true });

    cy.url({ timeout: 20000 }).should('include', '/home');
  });

  it('TC-LGN-003: should reject invalid email format and show validation error', () => {
    cy.submitLoginEmail(users.invalidEmailFormats[0]);

    cy.contains('Please enter a valid email', { timeout: 5000 }).should('be.visible');
    cy.url().should('include', '/login');
  });

  it('TC-LGN-004: should reject login with an incorrect password', () => {
    cy.proceedToPasswordStep(users.validUser.email);
    cy.get('#password').clear().type(users.wrongPassword, { delay: 30 });
    cy.contains('button', 'Login').click({ force: true });

    cy.contains('Invalid login details', { timeout: 5000 }).should('be.visible');
    cy.url().should('include', '/login');
  });

  it('TC-LGN-005: should show required-field validation for blank email', () => {
    cy.submitLoginEmail('');

    cy.contains('Email is required', { timeout: 5000 }).should('be.visible');
  });

  it('TC-LGN-006: should show required-field validation for blank password', () => {
    cy.proceedToPasswordStep(users.validUser.email);
    cy.get('#password').clear();
    cy.contains('button', 'Login').click({ force: true });

    cy.contains('Password is required', { timeout: 5000 }).should('be.visible');
  });

  it('TC-LGN-007: should block submission when both fields are empty', () => {
    cy.submitLoginEmail('');

    cy.contains('Email is required', { timeout: 5000 }).should('be.visible');
    cy.url().should('include', '/login');
  });

  it('TC-LGN-008: should mask password input by default', () => {
    cy.proceedToPasswordStep(users.validUser.email);

    cy.get('#password')
      .type(users.validUser.password)
      .should('have.attr', 'type', 'password');
  });

  it('TC-LGN-009: should toggle password visibility when eye icon is clicked', () => {
    cy.proceedToPasswordStep(users.validUser.email);
    cy.get('#password').type(users.validUser.password);

    cy.get('#password').parent().find('button').click({ force: true });

    cy.get('#password').should('have.attr', 'type', 'text');
  });

  it('TC-LGN-010: should navigate to Forgot Password screen', () => {
    cy.proceedToPasswordStep(users.validUser.email);
    cy.contains('Forgot Password?').click({ force: true });

    cy.url().should('include', '/forgot-password');
    cy.contains('Forgot Password').should('be.visible');
    cy.contains(/help you reset|reset it/i).should('be.visible');
    cy.get('#email').should('be.visible');
    cy.contains('button', 'Send Verification').should('be.visible');
  });

  it('TC-LGN-011: should send a reset link for a registered email', () => {
    cy.proceedToPasswordStep(users.validUser.email);
    cy.contains('Forgot Password?').click({ force: true });

    cy.contains('button', 'Send Verification').click({ force: true });

    cy.contains(/sent reset password link|check your email/i, { timeout: 10000 })
      .should('be.visible');
  });

  it('TC-LGN-012: should return to login screen when Back is clicked', () => {
    cy.proceedToPasswordStep(users.validUser.email);
    cy.contains('Forgot Password?').click({ force: true });

    cy.contains('Back').click({ force: true });
    cy.contains('Sign in to Tichi').should('be.visible');
    cy.get('#email').should('be.visible');
  });

  it('TC-LGN-013: should safely reject SQL injection payload in email field', () => {
    cy.submitLoginEmail(users.sqlInjectionPayload);

    cy.url({ timeout: 5000 }).should('not.include', '/home');
  });

  it('TC-LGN-014: should not execute XSS payload in email field', () => {
    cy.submitLoginEmail(users.xssPayload);

    cy.window().then((win) => {
      expect(win.__xss).to.be.undefined;
    });
    cy.url().should('not.include', '/home');
  });

  it('TC-LGN-015: should display Continue with Google option if available', () => {
    cy.get('body').then(($body) => {
      if ($body.text().includes('Google')) {
        cy.contains(/Continue with Google|Sign in with Google/i).should('be.visible');
      } else {
        cy.log('Google sign-in not present in this build');
      }
    });
  });
});
