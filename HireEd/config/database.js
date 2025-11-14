const { connect } = require('@google-cloud/cloud-sql-connector');
const mysql = require('mysql2/promise');

require('dotenv').config();

const initMySQL = async() => {
    const connector = new Connector();

    const client = await connector.getOptions({
        instanceConnectionName: process.env.DB_INSTANCE_CONNECTION,
        authType: 'service_account',
        keyfile: path.join(__dirname, 'team-121-476419-0a164be6f1b4.json'),
    });
    
    const pool = mysql.createPool({
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        socketPath: client,
    });

    return pool;
}

module.exports = initMySQL();

