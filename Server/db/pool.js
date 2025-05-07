const mysql = require('mysql')

const pool = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'new_password',
    database:'fake_profile_detector',
    connectionLimit:10
})

module.exports = pool