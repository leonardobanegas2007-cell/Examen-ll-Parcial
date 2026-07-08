const {
    obtenerClientes,
    insertarCliente,
    actualizarCliente,
    eliminarCliente
} = require("./clientes");

const btnGuardar = document.getElementById("btnGuardar");
const btnLimpiar = document.getElementById("btnLimpiar");

const tablaClientes = document.getElementById("tablaClientes");

const nombre = document.getElementById("nombre");
const apellido = document.getElementById("apellido");
const telefono = document.getElementById("telefono");
const correo = document.getElementById("correo");
const ciudad = document.getElementById("ciudad");

let idEditar = null;

cargarClientes();

btnGuardar.addEventListener("click", function () {

    if (
        nombre.value === "" ||
        apellido.value === "" ||
        telefono.value === "" ||
        correo.value === "" ||
        ciudad.value === ""
    ) {
        alert("Debe completar todos los campos.");
        return;
    }

    if (idEditar === null) {

        insertarCliente(
            nombre.value,
            apellido.value,
            telefono.value,
            correo.value,
            ciudad.value,

            function (error, resultado) {

                if (error) {
                    console.error(error);
                    alert("Error: " + error.message);
                    return;
                }

                alert("Cliente guardado correctamente.");

                limpiarFormulario();
                cargarClientes();

            }
        );

    } else {

        actualizarCliente(
            idEditar,
            nombre.value,
            apellido.value,
            telefono.value,
            correo.value,
            ciudad.value,

            function (error, resultado) {

                if (error) {
                    console.error(error);
                    alert("Error: " + error.message);
                    return;
                }

                alert("Cliente actualizado correctamente.");

                limpiarFormulario();
                cargarClientes();

            }

        );

    }

});

btnLimpiar.addEventListener("click", function () {

    limpiarFormulario();

});

function cargarClientes() {

    obtenerClientes(function (error, clientes) {

        if (error) {

            console.error(error);
            alert(error.message);
            return;

        }

        tablaClientes.innerHTML = "";

        clientes.forEach(function (cliente) {

            let fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${cliente.id}</td>
                <td>${cliente.nombre}</td>
                <td>${cliente.apellido}</td>
                <td>${cliente.telefono}</td>
                <td>${cliente.correo}</td>
                <td>${cliente.ciudad}</td>

                <td>

                    <button
                        class="btn btn-warning btn-sm"
                        onclick="editarCliente(
                            ${cliente.id},
                            '${cliente.nombre}',
                            '${cliente.apellido}',
                            '${cliente.telefono}',
                            '${cliente.correo}',
                            '${cliente.ciudad}'
                        )">

                        Editar

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="borrarCliente(${cliente.id})">

                        Eliminar

                    </button>

                </td>
            `;

            tablaClientes.appendChild(fila);

        });

    });

}

function editarCliente(id, nombreCliente, apellidoCliente, telefonoCliente, correoCliente, ciudadCliente){
    idEditar = id;
    nombre.value = nombreCliente;
    apellido.value = apellidoCliente;
    telefono.value = telefonoCliente;
    correo.value = correoCliente;
    ciudad.value = ciudadCliente;

    btnGuardar.textContent = "Actualizar";
    btnGuardar.classList.remove("btn-success");
    btnGuardar.classList.add("btn-warning");
}

function borrarCliente(id) {

    let confirmar = confirm("¿Desea eliminar este cliente?");

    if (!confirmar) {
        return;
    }

    eliminarCliente(id, function (error, resultado) {

        if (error) {

            console.error(error);
            alert(error.message);
            return;

        }

        alert("Cliente eliminado correctamente.");

        cargarClientes();

    });

}

function limpiarFormulario() {

    idEditar = null;

    nombre.value = "";
    apellido.value = "";
    telefono.value = "";
    correo.value = "";
    ciudad.value = "";

    btnGuardar.textContent = "Guardar";
    btnGuardar.classList.remove("btn-warning");
    btnGuardar.classList.add("btn-success");

}

window.editarCliente = editarCliente;
window.borrarCliente = borrarCliente;