document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const data = {
      nombre: form.nombre.value.trim(),
      email: form.email.value.trim(),
      telefono: form.telefono.value.trim()
    };

    if(!data.nombre || !data.email || !data.telefono){
      alert('Por favor completa todos los campos.');
      return;
    }

    try {
      const res = await fetch('/enviar', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
      });

      if(res.ok){
        alert('Datos enviados correctamente.');
        form.reset();
      } else {
        alert('Error al enviar los datos.');
      }
    } catch (err) {
      console.error(err);
      alert('No se pudo conectar con el servidor.');
    }
  });
});
