import React, { useState } from 'react';

function Formulario() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [usuarioRegistrado, setUsuarioRegistrado] = useState(null);

  const registrar = (e) => {
    e.preventDefault();
    if (!nombre || !correo || !telefono || !ciudad) {
      alert("Por favor rellena todos los campos.");
      return;
    }
    
    setUsuarioRegistrado({ nombre, correo, telefono, ciudad });
    alert("Usuario registrado con éxito");
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Taller 3: Formulario Simple</h2>
      <form onSubmit={registrar}>
        <div>
          <label>Nombre: </label>
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </div><br />
        <div>
          <label>Correo: </label>
          <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} />
        </div><br />
        <div>
          <label>Teléfono: </label>
          <input type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
        </div><br />
        <div>
          <label>Ciudad: </label>
          <input type="text" value={ciudad} onChange={(e) => setCiudad(e.target.value)} />
        </div><br />
        <button type="submit">Registrar</button>
      </form>

      {usuarioRegistrado && (
        <div style={{ marginTop: '20px', padding: '15px', border: '1px solid black', backgroundColor: '#f9f9f9' }}>
          <h3>✅ Usuario Registrado</h3>
          <p><strong>Nombre:</strong> {usuarioRegistrado.nombre}</p>
          <p><strong>Correo:</strong> {usuarioRegistrado.correo}</p>
          <p><strong>Teléfono:</strong> {usuarioRegistrado.telefono}</p>
          <p><strong>Ciudad:</strong> {usuarioRegistrado.ciudad}</p>
        </div>
      )}
    </div>
  );
}

export default Formulario;