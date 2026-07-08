const conexion = require("./database");

function obtenerClientes(callback) {

    const consulta = "SELECT * FROM clientes";

    conexion.query(consulta, function (error, resultados) {

        if (error) {
            callback(error, null);
            return;
        }

        callback(null, resultados);

    });

}

function insertarCliente(nombre, apellido, telefono, correo, ciudad, callback) {

    const consulta = `
        INSERT INTO clientes(nombre, apellido, telefono, correo, ciudad)
        VALUES(?,?,?,?,?)
    `;

    const valores = [
        nombre,
        apellido,
        telefono,
        correo,
        ciudad
    ];

    conexion.query(consulta, valores, function (error, resultado) {

        if (error) {
            callback(error, null);
            return;
        }

        callback(null, resultado);

    });

}

function actualizarCliente(id, nombre, apellido, telefono, correo, ciudad, callback) {

    const consulta = `
        UPDATE clientes SET

        nombre=?,
        apellido=?,
        telefono=?,
        correo=?,
        ciudad=?

        WHERE id=?
    `;

    const valores = [
        nombre,
        apellido,
        telefono,
        correo,
        ciudad,
        id
    ];

    conexion.query(consulta, valores, function (error, resultado) {

        if (error) {
            callback(error, null);
            return;
        }

        callback(null, resultado);

    });

}

function eliminarCliente(id, callback) {

    const consulta = "DELETE FROM clientes WHERE id=?";

    conexion.query(consulta, [id], function (error, resultado) {

        if (error) {
            callback(error, null);
            return;
        }

        callback(null, resultado);

    });

}

module.exports = {

    obtenerClientes,
    insertarCliente,
    actualizarCliente,
    eliminarCliente

};