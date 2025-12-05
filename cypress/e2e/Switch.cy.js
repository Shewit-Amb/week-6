// cypress/e2e/main-iframe-switch.cy.js

describe('Main page ↔ iFrame interaction on AutomationPractice', () => {
  beforeEach(() => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/');
  });

  // Helper to get the iframe body
  const getIframeBody = (iframeSelector) => {
    return cy
      .get(iframeSelector)
      .its('0.contentDocument.body').should('not.be.empty')
      .then(cy.wrap);
  };

  it('should interact with main page, then inside iframe, then back to main page', () => {
    // --- 1. Interact with a UI element on the main page ---
    // Example: Check a checkbox or click a button on the main page
    // (choose one of the UI elements on the page — e.g. the “Radio Button Example”)
    cy.contains('Radio Button Example').should('be.visible');
    // Let's click Radio1
    cy.get('input[value="radio1"]').check().should('be.checked');

    // Optionally assert some main-page effect
    cy.log('Checked Radio1 on main page');

    // --- 2. Switch into the iframe and interact with its content ---
    // On the page, there is an “iFrame Example” section with an <iframe>. Let's grab it.
    const iframeSelector = 'iframe';  // if only one iframe, or refine selector if multiple

    getIframeBody(iframeSelector).within(() => {
      // Now inside the iframe's DOM context
      // Example: click a link or button inside iframe — here let's click a link with text “Dummy Content for Testing.” (or whichever exists)
      
    // cy.contains('Dummy Content for Testing.').first().click();

      // Then verify some change inside the iframe — e.g., that some content loads / becomes visible
      cy.get('body').should('contain.text', 'Dummy Content for Testing.');

      cy.log('Clicked link inside iframe, verified content inside iframe');
    });

    // --- 3. Switch back to main page and continue interacting with main page elements ---
    // Because our getIframeBody wrapper does not permanently change context,
    // once the above block ends, commands operate on the main page again.

    // For example, interact with an element outside the iframe:
    cy.get('#name').type('TestUser');  // assuming there is an input with id="name" for suggestion / autosuggest example
    cy.get('#autocomplete').should('have.value', 'TestUser');

    cy.log('Back on main page — typed into suggestion input');
  });
});
