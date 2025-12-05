
// Testing Different Types of Alerts: Write a Cypress test script to handle
// JavaScript alerts (alert, confirmation, and prompt).
// • Your test should:
// • Click each alert button.
// • Capture the alert text and validate it.
// • Accept or dismiss the alert where applicable.
// • For prompts, provide input text and validate the result displayed on the
// page.
// Website: https://vinothqaacademy.com/alert-and-popup/

describe('JavaScript alerts ', () => {
it('Click each alert button', () => {
    cy.visit('https://vinothqaacademy.com/alert-and-popup/')

    cy.on("window: alert",(alm)=>{
    exepect(alm).to.equal("I am an alert box!")
})
    cy.get('.elementor-element-fc8696a > .elementor-widget-wrap > .elementor-element > .elementor-widget-container > center > button').click()
    cy.get('#demotwo').should('have.text', "You clicked on OK!")
})

it('Confirm alert button', () => {
    cy.visit('https://vinothqaacademy.com/alert-and-popup/')

    cy.on("window: confirm",(conf)=>{
    exepect(conf).to.equal("Confirm pop up with OK and Cancel button")
    // return true;
    // return false;
})
    cy.get('.elementor-element-01aedcf > .elementor-widget-wrap > .elementor-element > .elementor-widget-container > center > button').click()
    // cy.get('#demo').should('have.text', "You clicked on OK!")
    // cy.get('#demo').should('have.text', "You clicked on Cancel!")

})

it('Prompt alert', () => {
    cy.visit('https://vinothqaacademy.com/alert-and-popup/')
    cy.window().then((win)=>{
        cy.stub(win,'prompt').returns('Yes')
    })   
    cy.get('.elementor-element-d0c9145 > .elementor-widget-wrap > .elementor-element > .elementor-widget-container > center > button').click()
    cy.get('#demoone').should('have.text','Thanks for Liking Automation')
})
   // Confirm pop up with OK and Cancel button
// cy.window().then((win)=>{
//         cy.stub(win,'prompt').returns('No')
//     })   
// cy.get('#demoone').should('have.text', "User cancelled the prompt") 
})
