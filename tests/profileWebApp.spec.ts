import { log } from 'node:console';
import { FixturePage } from '../pages/fixture.page';

const page = new FixturePage();
let loginRes: string, loginUserName: string;

function login(userName: string, pass: string) {
    page.profileWebAppPage.clickLoginButton();
    return page.profileWebAppPage.inputUsernameAndPassword(
        userName,
        pass
    ).as('loginResponse').then((res) => {
        page.profileWebAppPage.verifyNavBarUserName(res.userName)
        loginRes = res;
        return cy.wrap(res)
    })
}

describe('Verify /fuel', () => {

    beforeEach(() => {
        page.profileWebAppPage.gotoProfileWebAppPage();
    })

    it('Should not redirect to /fuel before login', () => {
        page.profileWebAppPage.clickToFuelMenu();
        page.profileWebAppPage.verifySystemWontRedirectUserToFuelMenu()
    })

    it('Should redirect to /fuel after login', () =>
    {
        login(
            page.userInfo.userAccount.username, 
            page.userInfo.userAccount.password
        )

        page.profileWebAppDatabase.getUserId(
            page.userInfo.userAccount.thai_name,
            page.userInfo.userAccount.thai_lastname
        ).as('databaseResponse').then((databaseResponse) => {
            loginUserName = `${databaseResponse[0].th_name} ${databaseResponse[0].th_lastName}` 
            page.profileWebAppPage.verifyNavBarUserName(loginUserName)
        })

        page.profileWebAppPage.clickToFuelMenu();
        page.profileWebAppPage.verifySystemRedirectUserToFuelMenu();
    })
});