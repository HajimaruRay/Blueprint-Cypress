# Blueprint Cypress

Cypress test automation framework for the Hotel Web App. The project keeps the
same configuration, test-data, page-object, API-helper, and database-helper
layout as `BlueprintPlaywright`, adapted to Cypress.

## Requirements

- Node.js and npm
- A running Hotel Web App at the configured base URL
- An Aiven MySQL database for `sit`; `uat` uses MariaDB/MySQL at
  `localhost:3306` with the `hotelwebapp` database

## Installation

```bash
npm install
npx cypress install
```

## Configuration

`ENV` selects the test-data and database environment. It defaults to `sit`.
Available data folders are `sit` and `uat`; database configuration is in
`config/database.ts`. Application URLs are in `config/env.ts`.

The `sit` database connection requires `AIVEN_DB_PASSWORD` and
`AIVEN_CA_CERT_PATH`. Cypress loads these from `config/.env` when that file is
present; otherwise, set them in your shell or IDE environment. Keep the
password out of source control. `AIVEN_CA_CERT_PATH` must point to the Aiven CA
certificate file.

## Running Tests

Run Cypress in the interactive runner:

```bash
ENV=sit npm run cy:open
```

Run tests in headless mode:

```bash
AIVEN_DB_PASSWORD='<your-aiven-password>' \
AIVEN_CA_CERT_PATH='/path/to/ca.pem' \
ENV=sit npm run cy:run
```

On Windows PowerShell, set the environment variable before running:

```powershell
$env:ENV = "sit"
npm run cy:run
```

## Project Structure

```text
config/                 Environment, endpoint, and database configuration
data/                   Environment-specific JSON test data
pages/                  Cypress support fixtures and page objects
tests/                  Cypress test specifications
utils/api/              API helper classes
utils/database/         Database helper classes
utils/common_function.ts Shared step and database-query helpers
cypress.config.ts       Cypress configuration and database task
```

Database queries run through a Cypress Node task so database credentials and
the MySQL driver stay outside the browser process.
