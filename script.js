async function agregarDato() {

    const nombre = document.getElementById("nombre").value;

    if (nombre.trim() === "") {
        alert("Ingresa un nombre");
        return;
    }

    await fetch("/agregar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: nombre
        })
    });

    document.getElementById("nombre").value = "";

    obtenerDatos();
}

async function obtenerDatos() {

    const respuesta = await fetch("/datos");

    const datos = await respuesta.json();

    const lista = document.getElementById("lista");

    lista.innerHTML = "";

    datos.forEach(dato => {

        lista.innerHTML += `
        <li>

            <span>${dato.nombre}</span>

            <div class="botones">

                <button
                    class="btn-editar"
                    onclick="editarDato('${dato._id}','${dato.nombre}')">
                    Editar
                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminarDato('${dato._id}')">
                    Eliminar
                </button>

            </div>

        </li>
        `;
    });
}

async function editarDato(id, nombreActual) {

    const nuevoNombre = prompt(
        "Ingresa el nuevo nombre:",
        nombreActual
    );

    if (!nuevoNombre) return;

    await fetch(`/actualizar/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: nuevoNombre
        })
    });

    obtenerDatos();
}

async function eliminarDato(id) {

    const confirmar = confirm(
        "¿Seguro que deseas eliminar este registro?"
    );

    if (!confirmar) return;

    await fetch(`/eliminar/${id}`, {
        method: "DELETE"
    });

    obtenerDatos();
}

obtenerDatos();