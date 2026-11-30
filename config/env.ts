const APIBase = Cypress.env('APIDOMAIN')

if (typeof APIBase !== 'string' || !APIBase) {
    throw new Error('APIDOMAIN is not set in the environment')
}

export const baseurl = {
    apiBaseUrl: {
        sit: `https://${APIBase}.vercel.app`,
        uat: `https://${APIBase}.vercel.app`,
    },
    projectBaseUrl: {
        sit: 'https://hajimaruray.github.io/#/',
        uat: 'https://hajimaruray.github.io/#/',
    }
}