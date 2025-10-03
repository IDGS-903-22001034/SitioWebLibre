//creating database structure

const db = new Dexie("ContactosDB");
db.version(1).stores({contactos: "++id, contacto"});

const form = document.querySelector("#new-task-form");
const nombreInput = document.querySelector("#nombre-input");
const telefonoInput = document.querySelector("#telefono-input");
const correoInput = document.querySelector("#correo-input");
const fechaInput = document.querySelector("#fecha-input")
const list_el = document.querySelector("#tabla-body");

//add todo
form.onsubmit = async (event) => {
    event.preventDefault();
    const nombre = nombreInput.value;
    const telefono = telefonoInput.value;
    const correo = correoInput.value;
    const fecha = fechaInput.value;
    await db.contactos.add({nombre, telefono, correo, fecha});
    await getContactos();
    form.reset();
};

//display todo
const getContactos = async () => {
    const allContactos = await db.contactos.reverse().toArray();
    list_el.innerHTML = allContactos
        .map(
            (contacto) =>`
                        <tr>
                        <th scope="row">${contacto.nombre}</th>
                        <td>${contacto.telefono}</td>
                        <td>${contacto.correo}</td>
                        <td>${contacto.fecha}</td>
                        
                        <td>
                        <div class="actions">
                        <button class="delete" onclick="deleteContacto(event, ${contacto.id})">Delete</button>
                        </div>
                        </td>
                        </tr>
                
            `
        )
        .join("");
};
window.onload = getContactos;


//delete todo
const deleteContacto = async (event, id) => {
    await db.contactos.delete(id);
    await getContactos();
}


// 1. Obtener referencias a los elementos del DOM
const inputBuscador = document.getElementById('inputBuscador');
const listaResultados = document.getElementById('tabla');
const elementosLista = listaResultados.querySelectorAll('th'); // Todos los elementos de la lista

// 2. Añadir un listener al inputBuscador
inputBuscador.addEventListener('input', function() {
  // Obtener el texto que el usuario está escribiendo y convertirlo a minúsculas
  const textoBusqueda = inputBuscador.value.toLowerCase();

  // 3. Filtrar los elementos de la lista
  elementosLista.forEach(elemento => {
    // Obtener el texto de cada elemento de la lista y convertirlo a minúsculas
    const textoElemento = elemento.textContent.toLowerCase();

    // 4. Mostrar u ocultar elementos según la coincidencia
    if (textoElemento.includes(textoBusqueda)) {
      elemento.style.display = 'block'; // Mostrar el elemento si contiene el texto de búsqueda
    } else {
      elemento.style.display = 'none'; // Ocultar el elemento si no contiene el texto de búsqueda
    }
  });
});
