async function agregarDato() {


const nombre = document.getElementById("nombre").value;

await fetch("http://localhost:3000/agregar", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ nombre })
});

obtenerDatos();


}

async function obtenerDatos() {


const respuesta = await fetch("http://localhost:3000/datos");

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
