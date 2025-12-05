// Login Using Fixture Data: Write a Cypress test script to log in using fixture
// data.
// • Your test should:
// • Use a fixture file containing valid username and password.
// • Load the fixture data in the test.
// • Enter the username and password into the login form.
// • Click the login button.
// • Verify successful login by checking the redirected URL or page content.
// Website: https://rahulshettyacademy.com/loginpagePractise/

describe('Using Fixture Data', () => {
  it('uses fixture data', function() {
    cy.fixture('login.json').then((data)=>{
        this.data=data
         cy.visit('https://rahulshettyacademy.com/loginpagePractise/')
    cy.get('#username').type(this.data.username)
    cy.get('#password').type(this.data.password)
    //  cy.get('#username').type('fevu')
    //    cy.get('#password').type('pass123')
    cy.get('#signInBtn').click()
    })
   
  })
})