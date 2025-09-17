const mysql = require('mysql2');

const pool = mysql.createPool({
    host: '192.168.56.101',
    user: 'admin00',
    password: 'alumno',
    database: 'mini_crm',
     port: 3306 
});

module.exports = pool.promise();
