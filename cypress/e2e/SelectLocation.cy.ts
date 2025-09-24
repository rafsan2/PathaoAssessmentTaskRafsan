import { LandingPage } from "../Page Object Models/landingPage"
import { HomePage } from "../Page Object Models/homePage"

const landingPage = new LandingPage()
const homePage = new HomePage()

describe('Food Landing Page Test', () => {

  it('Verify logged in users are able to select location when valid address is provided', () => {

    landingPage.navigateToLandingPage()
    landingPage.maximizeTheWindow()
    landingPage.clickOnLoginRegisterButton()
    landingPage.enterValidCredentials()
    landingPage.clickOnOtpButton()
    landingPage.enterOtp()
    landingPage.clickOnContinueButton()

    homePage.enterLocation('Gabtoli, Dhaka')
    homePage.selectLoction()
    homePage.addressAssertion()
  })

})