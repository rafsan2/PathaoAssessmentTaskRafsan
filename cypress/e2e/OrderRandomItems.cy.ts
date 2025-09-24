import { LandingPage } from "../Page Object Models/landingPage"
import { HomePage } from "../Page Object Models/homePage"

const landingPage = new LandingPage()
const homePage = new HomePage()

describe('Food Landing Page Test', () => {

  it.only('Verify Guest users are able to select random restaurant & items when valid address is provided', () => {

    landingPage.navigateToLandingPage()
    landingPage.maximizeTheWindow()
    
    homePage.enterLocation('Gabtoli, Dhaka')
    homePage.selectLoction()

    landingPage.clickSeeRestaurantsButton()
    landingPage.clickRestaurant()
    landingPage.clickItem1()
    landingPage.clickItem2()


  })

})