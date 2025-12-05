describe('dynamic web table with rows, columns, and pagination', () => {
  it('passes', () => {
    cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/offers')
    cy.get('table tbody tr:nth-child(4) > :nth-child(1)').contains('Rice').should('exist')
        cy.get('table tbody tr:nth-child(4) > :nth-child(1)').each(($el,index,list)=>{
            var fruitName= $el.text()
        if (fruitName.includes ('Rice')){
        cy.get('table tbody tr:nth-child(4) > :nth-child(1)').eq(index).next().then((price)=>{
            var fruitPrice= price.text()
            expect(fruitPrice).be.equal('37')
            })
        // cy.get('table tbody tr:nth-child(4) > :nth-child(1)').eq(index).next().then((DiscountPrice)=>{
        //     var discountPrice= DiscountPrice.text()
        //     expect(discountPrice).be.equal('46')
        //     })
        }
    })
    
  })
})



// describe('Offers table – find item across pagination', () => {
//   const itemToFind = 'Rice';
//   const expectedPrice = '₹37';

//   before(() => {
//     // Visit the Offers page
//     cy.visit('https://rahulshettyacademy.com/seleniumPractise/#/offers');
//   });

//   it(`should find ${itemToFind} in the table (across pagination) and verify its price`, () => {
//     let found = false;

//     function searchInCurrentPage() {
//       // Look for the item in the visible rows
//       cy.get('table tbody').then($tbody => {
//         const matchingCell = $tbody.find('td').filter((i, td) => td.innerText.trim() === itemToFind);
//         if (matchingCell.length > 0) {
//           found = true;
//           // Alias the corresponding row for further assertions
//           cy.wrap(matchingCell)
//             .closest('tr')
//             .as('targetRow');
//         }
//       });
//     }

//     function verifyRow() {
//       cy.get('@targetRow').within(() => {
//         // On the offers page, first column is the vegetable name, second column is price
//         cy.get('td').eq(1).should('contain.text', expectedPrice);
//       });
//     }

//     function gotoNextPage() {
//       // On this site, the pagination uses a button with text "Next"
//       cy.contains('button', 'Next').click();
//       // Wait for the table body to be re-rendered / loaded
//       cy.get('table tbody').should('exist');
//     }

//     function searchAcrossPages() {
//       searchInCurrentPage();

//       cy.then(() => {
//         if (found) {
//           cy.log(`Found ${itemToFind} on this page`);
//           verifyRow();
//         } else {
//           // If not found — attempt to navigate to next page
//           cy.contains('button', 'Next').then($btn => {
//             if ($btn.length && !$btn.prop('disabled')) {
//               gotoNextPage();
//               searchAcrossPages();
//             } else {
//               throw new Error(`Item "${itemToFind}" not found in any page of the table`);
//             }
//           });
//         }
//       });
//     }

//     searchAcrossPages();
//   });
// });
