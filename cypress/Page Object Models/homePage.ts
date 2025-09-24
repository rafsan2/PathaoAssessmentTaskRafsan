export class HomePage{

    locationField = '.pt-input'

    checkoutButton ='.card-shadow > [data-testid="checkout-btn"] > .rounded-lg'
    confirmOrderButton = '[data-testid="confirm-selection"] > .pt-btn-primary'

    enterLocation(address: string){

        cy.get(this.locationField)
        .type(address)
        .wait(3000)

    }

    selectLoction(){

        cy.contains('Gabtoli, Dhaka')
        .click()

    }

    addressAssertion(){

        cy.get('.pt-input')
        .should('have.value', 'Gabtoli, Dhaka')

    }

    clickCheckoutButton(){

        cy.get(this.checkoutButton)
        .click()
        .wait(3000) 
    
    }

    clickConfirmOrderButton(){

        cy.get(this.confirmOrderButton)
        .click()
        .wait(3000) 
    }

}