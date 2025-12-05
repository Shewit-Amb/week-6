
// Handling Dropdown with Hover and Submenu: Write a Cypress test script that
// handles a dropdown menu with a submenu that appears on hover.
// • Your test should:
// • Hover over the element that triggers the submenu.
// • Verify that the submenu is displayed.
// • Validate the content of the submenu (e.g., correct items are visible).
// Website: https://rahulshettyacademy.com/AutomationPractice/


describe('dropdown menu with a submenu that appears on hover', () => {
  it('hover', () => {
    cy.visit('https://rahulshettyacademy.com/AutomationPractice/')

    // cy.get('#mousehover').trigger('mouseover')
    cy.get("#mousehover").invoke('show').should('be.visible')
    cy.get('.mouse-hover-content').invoke('show').should('be.visible')
    cy.contains('Top').should('be.visible')
     cy.contains('Reload').should('be.visible')

  })
})