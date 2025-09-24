export class LandingPage {

    loginRegisterButton = "//button[@class='rounded-md pt-btn-primary pt-btn user-auth-button log-in']"
    loginMobileField = "//input[@class='vti__input']"
    otpButton = "//button[@class='webauth__button']"
    otpInputField = "//input[contains(@class, 'webauth__otp-input')]"
    continueButton = "//button[@class='webauth__button webauth__element-margin']"

    seeRestaurantsButton = '.rounded-lg'
    restaurant = ':nth-child(1) > [data-testid="restaurant-card"] > [data-testid="restaurant-item-info"]'
    item1 = ':nth-child(1) > .all-restaurants-area > [data-testid="item-card"] > :nth-child(1) > [data-testid="item"] > .left-area > .bottom-section > [data-testid="add-to-cart"] > .rounded-full'
    item2 = ':nth-child(1) > .all-restaurants-area > [data-testid="item-card"] > :nth-child(2) > [data-testid="item"] > .left-area > .bottom-section > [data-testid="add-to-cart"] > .rounded-full'
    
    checkoutButton = '[data-testid="checkout-btn"] > .rounded-lg'


    navigateToLandingPage() {

        cy.visit('https://food-web.p-stageenv.xyz/')

    }

     maximizeTheWindow(){

        cy.viewport(window.screen.width, window.screen.height)

    }

    clickOnLoginRegisterButton() {

        cy.xpath(this.loginRegisterButton).click()

    }

    enterValidCredentials(){

        cy.xpath(this.loginMobileField)
        .type('1521432574')
        .wait(2000)

    }

    clickOnOtpButton(){

        cy.xpath(this.otpButton)
        .click()
        .wait(3000)

    }

    enterOtp(){

        const otp = '222222';

        cy.xpath(this.otpInputField).each((el, index) => {
        cy.wrap(el)
            .should('be.visible')
            .type(otp.charAt(index), { force: true, delay: 100 }); // 100ms delay
        });

    }

    clickOnContinueButton(){

        cy.xpath(this.continueButton)
        .click()
        .wait(5000)
        
    }

    clickSeeRestaurantsButton(){

        cy.get(this.seeRestaurantsButton)
        .click()
        .wait(2000)

    }

    clickRestaurant(){

        cy.get(this.restaurant)
        .click()
        .wait(3000)

    }

    clickItem1(){

        cy.get(this.item1)
        .click()
        .wait(2000)


    }

    clickItem2(){

        cy.get(this.item2)
        .click()
        .wait(2000)
    }

    clickOnCheckoutButton(){

        cy.get(this.checkoutButton)
        .click()
        .wait(3000)

    }

}