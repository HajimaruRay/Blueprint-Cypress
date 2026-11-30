import { baseurl } from '../config/env';
import { endpoints } from '../config/endpoint';
import { profileWebAppAPI } from '../utils/api/profileWebAppAPI';
import { step } from '../utils/common_function';
const ENV = Cypress.env('environment') as string;

const userInfo = require(`../data/${ENV}/userInfo.json`);

export class ProfileWebAppPage {
    readonly profileWebAppAPI: profileWebAppAPI;

    readonly loginButtonNavLocator: string;
    readonly usernameInputLocator: string;
    readonly passwordInputLocator: string;
    readonly loginButtonLocator: string;
    readonly navBarUserName: string;
    readonly fuelPageNavBarNavigator: string;

    readonly userInfo: typeof userInfo;

    constructor() {
        this.profileWebAppAPI = new profileWebAppAPI();

        this.loginButtonNavLocator = '[data-testid="navbar-link-login"]';
        this.usernameInputLocator = '[data-testid="login-username-input"]';
        this.passwordInputLocator = '[data-testid="login-password-input"]';
        this.loginButtonLocator = '[data-testid="login-submit-button"]';
        this.navBarUserName = '[data-testid="navbar-user-id"]';
        this.fuelPageNavBarNavigator = '[data-testid="navbar-brand"]'

        this.userInfo = userInfo;
    }

    gotoProfileWebAppPage() {
        return step('Go to Profile Web App Page', () => {
            const environment = ENV as keyof typeof baseurl.projectBaseUrl;
            const url = baseurl.projectBaseUrl[environment];
            cy.visit(url);
            cy.url().should('include', url);
        });
    }

    clickLoginButton() {
        return step('Click Login Button', () => {
            cy.get(this.loginButtonNavLocator).click();
            cy.url().should('contain', '/login');
        });
    }

    inputUsernameAndPassword(username: string, password: string) {
        return step('Input Username and Password', () => {
            cy.get(this.usernameInputLocator).type(username);
            cy.get(this.passwordInputLocator).type(password);
            return this.profileWebAppAPI.getLoginDetails(() => cy.get(this.loginButtonLocator).click()).then((response) => {
                expect(response.user).to.have.property('userName', `${this.userInfo.userAccount.thai_name} ${this.userInfo.userAccount.thai_lastname}`);
                return response.user;
            });
        });
    }

    verifyNavBarUserName(expectedUserName: string) {
        return step('Verify NavBar User Name', () => {
            cy.get(this.navBarUserName).should('contain.text', expectedUserName);
        });
    }

    clickToFuelMenu() {
        step('Click To Fuel Menu',() => {
            cy.get(this.fuelPageNavBarNavigator).should('be.visible').click();
        })
    }

    verifySystemRedirectUserToFuelMenu() {
        step('Verify System Redirect User To Fuel Menu', () => {
            cy.url().should('contain', '/fuel');
        })
    }

    verifySystemWontRedirectUserToFuelMenu() {
        step('Verify System Redirect User To Fuel Menu', () => {
            cy.url().should('not.contain', '/fuel');
        })
    }
}