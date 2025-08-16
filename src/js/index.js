// Elementos del DOM
const galeriaPersonajes = document.querySelector(".container-img");
const botonCrear = document.getElementById("btn-create");
const botonVerGaleria = document.getElementById("btn-see");

async function obtenerPersonajesSanrio() {
    try {
        const respuesta = await fetch(`http://localhost:3000/items`);
        const personajes = await respuesta.json();
        mostrarPersonajes(personajes);
        configurarBotonesEliminar();
    } catch (error) {
        console.error("Error al obtener personajes:", error);
    }
}

function mostrarPersonajes(personajes) {
    galeriaPersonajes.innerHTML = `
        ${personajes.map(personaje => crearTarjetaPersonaje(personaje)).join("")}
    `;
}

function crearTarjetaPersonaje(personaje) {
    return `
        <div class="post">
            <h2>${personaje.nombre}</h2>
            <img src="${personaje.url}" alt="${personaje.nombre}">
            <p>${personaje.descripcion}</p>
            <button class="btn-delete" data-id="${personaje.id}">Eliminar</button>
        </div>
    `;
}

function configurarBotonesEliminar() {
    document.querySelectorAll(".btn-delete").forEach(boton => {
        boton.addEventListener("click", async (evento) => {
            const idPersonaje = evento.target.getAttribute("data-id");
            await eliminarPersonaje(idPersonaje);
            await obtenerPersonajesSanrio();
        });
    });
}

async function eliminarPersonaje(id) {
    try {
        await fetch(`http://localhost:3000/items/${id}`, {
            method: "DELETE"
        });
    } catch (error) {
        console.error("Error al eliminar personaje:", error);
    }
}

async function crearNuevoPersonaje(evento) {
    evento.preventDefault();

    const nombre = document.getElementById("img-title").value.trim();
    const descripcion = document.getElementById("img-desc").value.trim();
    const url = document.getElementById("img-url").value.trim();

    if (!nombre || !descripcion || !url) {
            alert("Por favor, completa todos los campos del personaje");
        return;
    }

    const nuevoPersonaje = { nombre, descripcion, url };

    try {
        await fetch(`http://localhost:3000/items`, {
            method: 'POST',
            body: JSON.stringify(nuevoPersonaje),
            headers: { 'Content-Type': 'application/json' }
        });
        await obtenerPersonajesSanrio();
    } catch (error) {
        alert("Hubo un error al crear el personaje");
    }
}

function alternarVisibilidadGaleria(evento) {
    evento.preventDefault();
    const estaOculta = galeriaPersonajes.style.display === "none";
    galeriaPersonajes.style.display = estaOculta ? "grid" : "none";
}

botonCrear.addEventListener("click", crearNuevoPersonaje);
botonVerGaleria.addEventListener("click", alternarVisibilidadGaleria);

obtenerPersonajesSanrio();
