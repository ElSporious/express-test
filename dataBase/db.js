const mysql = require('mysql2/promise')

const conexion = mysql.createPool({
    host:'localhost',
    user:'root',
    password:'',
    database:'ecommerce',
    waitForConnections:true,
    connectionLimit:10,
    queueLimit:2
})

module.exports = conexion;