import { LandingPage } from "../Page Object Models/landingPage"
import { HomePage } from "../Page Object Models/homePage"

const landingPage = new LandingPage()
const homePage = new HomePage()

describe('Food Landing Page Test', () => {

  it.only('Verify Logged In users are able to checkout when random restaurant & items with valid address is provided', () => {

    landingPage.navigateToLandingPage()
    landingPage.maximizeTheWindow()
    landingPage.clickOnLoginRegisterButton()
    landingPage.enterValidCredentials()
    landingPage.clickOnOtpButton()
    landingPage.enterOtp()
    landingPage.clickOnContinueButton()
    
    homePage.enterLocation('Gabtoli, Dhaka')
    homePage.selectLoction()

    landingPage.clickSeeRestaurantsButton()
    landingPage.clickRestaurant()
    landingPage.clickItem1()
    landingPage.clickItem2()
    landingPage.clickOnCheckoutButton()
    homePage.clickCheckoutButton()
    homePage.clickConfirmOrderButton()


  })

})