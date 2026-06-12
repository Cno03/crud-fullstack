async function agregarDato() {

    const nombre = document.getElementById("nombre").value;

    await fetch("/agregar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nombre })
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
            <li>${dato.nombre}</li>
        `;
    });
}

obtenerDatos();