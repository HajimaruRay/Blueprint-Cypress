import { query, step } from '../common_function';

export class profileWebAppDatabase {
  getUserId(th_name: string , th_lastname: string) {
    return step('Get User Id', () =>
      query(`SELECT * FROM users WHERE th_name = '${th_name}' AND th_lastName = '${th_lastname}'`).then((row) => {
        if (!row) {
          throw new Error('No data returned from database');
        }
        return row
      })
    );
  }
}