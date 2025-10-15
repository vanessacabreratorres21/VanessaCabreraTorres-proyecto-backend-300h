// Selecciona el formulario
const form = document.querySelector('form');

// Cuando el usuario intente enviar el formulario
form.addEventListener('submit', function(event) {
    // Guardar lo que escribió el usuario
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const telefono = form.telefono.value.trim();

    // Revisar si algún campo está vacío
    if(nombre === "" || email === "" || telefono === "") {
        alert("Por favor, completa todos los campos.");
        event.preventDefault(); // Detiene que el formulario se envíe
    }
});
