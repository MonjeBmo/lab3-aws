export const handler = async (event) => {
    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type"
    };
  
  
    const data = JSON.parse(event.body);
  
    const nombre = data.nombre?.trim();
    const email = data.email?.trim();
    const mensaje = data.mensaje?.trim();
  
    if(mensaje.length < 10) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "El mensaje debe tener al menos 10 caracteres" })
      };
    }


    if (!nombre || !email || !mensaje) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Campos incompletos" })
      };
    }
  
    // Aquí podrías guardar en base de datos o enviar por email
  
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ mensaje: `Formulario recibido correctamente informacion recibida: ${nombre}, ${email}. ${mensaje} ` })
    };
  };