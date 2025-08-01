document
  .getElementById("contactForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();

    // Sacamos los valores del formulario y limpiamos espacios
    const nombre = e.target.nombre.value.trim();
    const email = e.target.email.value.trim();
    const mensaje = e.target.mensaje.value.trim();

    // Validación extra con JS si querés asegurarte de que no manden campos vacíos
    if (!nombre || !email || !mensaje) {
      alert("Todos los campos son obligatorios");
      return;
    }

    const data = { nombre, email, mensaje };

    try {
      const respuesta = await fetch(
        "https://yk2uin9d41.execute-api.us-east-1.amazonaws.com/formularioContacto",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );
      const resBody = await respuesta.json();
      if (respuesta.ok) {
        alert(resBody.mensaje);
        e.target.reset();
      } else {
        alert(resBody.error || "Ocurrió un error al enviar el formulario");
      }
    } catch (error) {
      alert("error de conecxion");
      console.error(error);
    }
  });
