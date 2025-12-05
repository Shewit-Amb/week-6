import 'cypress-iframe'

describe('Handling Button Inside an iFrame', () => {
    it('interacts with a button inside an iframe', () => {
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
        // cy.frameLoaded('#root')
        cy.iframe().find('a[href *=mentorship]').eq(0).click()
        cy.iframe().find('a[href *=mentorship]'). eq(0).should('be.visible')
    });
       
});


//  5. Handling Button Inside an iFrame: Write a Cypress test script that interacts
// with a button inside an iframe.
// • Your test should:
// • Switch context to the
// • Click on the button inside the iframe.
// • Verify that a success message is displayed inside the iframe after
// clicking.
// Website: https://rahulshettyacademy.com/AutomationPractice/