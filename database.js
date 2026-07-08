const mysql = require("mysql2");

const conexion = mysql.createPool({

    host: "localhost",

    user: "root",

    password: "banegas2007", 

    database: "empresa",

    waitForConnections: true,

    connectionLimit: 10,

    queueLimit: 0

});

conexion.getConnection(function (error, connection) {

    if (error) {

        console.log("Error al conectar MySQL:", error);
        return;

    }

    console.log("Conexión exitosa");

});

module.exports = conexion;