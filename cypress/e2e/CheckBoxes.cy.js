// Handling Table with Checkboxes: Write a Cypress test script that interacts
// with a web table containing checkboxes.
// • Your test should:
// • Locate rows with checkboxes.
// • Select (check) and deselect some checkboxes.
// • Verify that the correct rows are selected.
// • Validate any change in the UI after interacting with the checkboxes.
// Website: https://vinothqaacademy.com/webtable/

// describe('Handling Table with Checkboxes', () => {
//   it('passes', () => {
//     cy.visit('https://vinothqaacademy.com/webtable/')
//   })
// })

describe('WebTable with checkboxes – select / deselect rows', () => {
  before(() => {
    cy.visit('https://vinothqaacademy.com/webtable/');
  });

  it('should select and deselect some rows via checkboxes, and verify selection state', () => {
    // Example: select the rows for "Jane Smith" and "Sarah Lee", then deselect "Sarah Lee"
    const rowsToSelect = ['Jane Smith', 'Sarah Lee'];
    const rowToDeselect = 'Sarah Lee';

    // Helper to find a row by name
    function findRowByName(name) {
      return cy.get('table tbody tr').filter((index, tr) => {
        const rowName = tr.querySelectorAll('td')[1]?.innerText.trim();
        return rowName === name;
      });
    }

    // Select checkboxes for the names in rowsToSelect
    rowsToSelect.forEach((name) => {
      findRowByName(name)
        .should('exist')
        .within(() => {
          cy.get('input[type="checkbox"]').check().should('be.checked');
        });
    });

    // Now verify the correct rows are selected
    findRowByName('Jane Smith').within(() => {
      cy.get('input[type="checkbox"]').should('be.checked');
    });
    findRowByName('Sarah Lee').within(() => {
      cy.get('input[type="checkbox"]').should('be.checked');
    });

    // Optionally: verify some UI change — e.g., that “Delete Selected Rows” button is enabled
    // (assuming there is such a button and it becomes enabled when at least one checkbox is checked)
    cy.contains('button', 'Delete Selected Rows').should('not.be.disabled');

    // Deselect one row (Sarah Lee)
    findRowByName(rowToDeselect).within(() => {
      cy.get('input[type="checkbox"]').uncheck().should('not.be.checked');
    });

    // Verify only Jane Smith remains selected
    findRowByName('Jane Smith').within(() => {
      cy.get('input[type="checkbox"]').should('be.checked');
    });
    findRowByName('Sarah Lee').within(() => {
      cy.get('input[type="checkbox"]').should('not.be.checked');
    });

    // (Optional) Click the Delete Selected Rows button and verify the row disappears
    cy.contains('button', 'Delete Selected Rows').click();

    // After deletion, Jane Smith’s row should no longer exist (assuming deletion removes selected rows)
    cy.get('table tbody tr').should('not.contain', 'Jane Smith');
  });
});
