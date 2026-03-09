require('dotenv').config();

module.exports = {
  connection: function (env) {
    const connection = {
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || '3306',
      dialect: process.env.DB_TYPE,
    };

    const auth = connection.password ? connection.username + ':' + connection.password : connection.username;
    let database = connection.database + `_${env}`;
    let path = connection.database ? '/' + connection.database : '';
    let url = connection.dialect + '://' + auth + '@' + connection.host + ':' + connection.port + path;

    if (connection.dialect === 'sqlite') {
      database = './' + database + '.db';
      url = 'file:' + database;
    }

    return { ...connection, database, url };
  },
};
