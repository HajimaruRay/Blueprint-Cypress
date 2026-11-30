export function step(stepName: string, action: () => any) {
  cy.log(stepName);
  return action();
}

export function query(sqlQuery: string): any {
  return cy.task('queryDatabase', sqlQuery).then((rows) => rows as T[]);
}
