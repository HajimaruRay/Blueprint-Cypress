import { readFileSync } from 'node:fs';

function requiredEnvironmentVariable(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }

    return value;
}

export function getDatabaseConfig(environment: string) {
    switch (environment) {
        case 'sit':
            return {
                host: 'project-web-app-chonlareeketkorwoing-cfd3.f.aivencloud.com',
                port: 17395,
                user: 'avnadmin',
                password: requiredEnvironmentVariable('AIVEN_DB_PASSWORD'),
                database: 'defaultdb',
                ssl: {
                    ca: readFileSync(requiredEnvironmentVariable('AIVEN_CA_CERT_PATH')),
                    rejectUnauthorized: true,
                },
            };
        case 'uat':
            return {
                host: 'localhost',
                port: 3306,
                user: 'root',
                password: '',
                database: 'hotelwebapp',
            };
        default:
            return undefined;
    }
}
