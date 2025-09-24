import { LandingPage } from "../Page Object Models/landingPage"

const landingPage = new LandingPage()

describe('Food Landing Page Test', () => {
  it('Verify guest users are redirected to Pathao Food Landing Page', () => {

    landingPage.navigateToLandingPage()
    landingPage.maximizeTheWindow()
    landingPage.clickOnLoginRegisterButton()

  })

  it('Verify users are able to login when valid credentials are provided', () => {

    landingPage.navigateToLandingPage()
    landingPage.maximizeTheWindow()
    landingPage.clickOnLoginRegisterButton()
    landingPage.enterValidCredentials()
    landingPage.clickOnOtpButton()
    landingPage.enterOtp()
    landingPage.clickOnContinueButton()

  })

})