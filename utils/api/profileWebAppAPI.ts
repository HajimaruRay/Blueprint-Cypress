const ENV = Cypress.env('environment') as string;

import { step } from '../common_function';
import { baseurl } from '../../config/env';
import { endpoints } from '../../config/endpoint';

export class profileWebAppAPI {

  getLoginDetails(clickAction: () => any) {
    return step('Get Login Details', () => {
      cy.intercept('POST', '**/api/v1.0/login').as('loginDetails');
      clickAction();
      return cy.wait('@loginDetails').then(({ response }) => {
        if (!response) {
          throw new Error('Login details request returned no response');
        }
        return response.body;
      });
    });
  }

  healthCheck() {
    const environment = ENV as keyof typeof baseurl.apiBaseUrl;
    const url = `${baseurl.apiBaseUrl[environment]}${endpoints.healthCheck}`;

    return step('Health Check', () =>
      cy.request({ url }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.status).to.eq('success');
        return JSON.stringify(response.body, null, 2);
      })
    );
  }
}