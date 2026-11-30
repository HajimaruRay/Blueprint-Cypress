import { defineConfig } from 'cypress';
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import mysql from 'mysql2/promise';
import { getDatabaseConfig } from './config/database';

const envFilePath = 'config/.env';
if (existsSync(envFilePath)) {
  loadEnvFile(envFilePath);
}

const environment = process.env.ENV || 'sit';

export default defineConfig({
  fixturesFolder: 'data',
  e2e: {
    specPattern: 'tests/**/*.spec.ts',
    setupNodeEvents(on) {
      on('task', {
        log(message: string) {
          console.log(message);
          return null;
        },

        async queryDatabase(sqlQuery: string) {
          const configDB = getDatabaseConfig(environment);
          if (!configDB) {
            throw new Error(`Unsupported database environment: ${environment}`);
          }

          const connection = await mysql.createConnection(configDB);
          try {
            const [rows] = await connection.query(sqlQuery);
            return rows;
          } finally {
            await connection.end();
          }
        },
      });
    },
  },
  env: {
    environment,
    APIDOMAIN: process.env.APIDOMAIN,
  },
});
