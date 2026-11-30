const ENV = Cypress.env('environment') as string;

import { url } from 'inspector/promises';
import { endpoints } from '../config/endpoint';
import { baseurl } from '../config/env';
import { ProfileWebAppPage } from '../pages/profileWebApp.page';
import { profileWebAppAPI } from '../utils/api/profileWebAppAPI';
import { profileWebAppDatabase } from '../utils/database/profileWebAppDatabase';

const userInfo = require(`../data/${ENV}/userInfo.json`);

export class FixturePage {

    readonly profileWebAppPage: ProfileWebAppPage;
    readonly profileWebAppAPI: profileWebAppAPI;
    readonly profileWebAppDatabase: profileWebAppDatabase;
    readonly url: typeof url;
    readonly endpoints: typeof endpoints;
    readonly baseurl: typeof baseurl;
    readonly userInfo: typeof userInfo;

    constructor() {
        this.profileWebAppPage = new ProfileWebAppPage();
        this.profileWebAppAPI = new profileWebAppAPI();
        this.profileWebAppDatabase = new profileWebAppDatabase();
        this.url = url;
        this.endpoints = endpoints;
        this.baseurl = baseurl;
        this.userInfo = userInfo;
    }
}