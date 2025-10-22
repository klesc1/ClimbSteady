const sql = require('mssql/msnodesqlv8');


//database config - informs node.js how to connect to db
const dbConfig = {
    server: 'localhost\\SQLEXPRESS',
    database: 'CLIMBDB',
    options: {trustedConnection: true} //use windows login
};
//connect to db server
sql.connect(dbConfig)
    .then(() => console.log('Connected to SQL Server'))
    .catch(err => console.error('SQL Error:', err));

module.exports = sql;