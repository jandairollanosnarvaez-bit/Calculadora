import React, { useState } from 'react';

function TodoList() {
  const [tarea, setTarea] = useState("");
  const [tareas, setTareas] = useState([]);

  const agregarTarea = () => {
    if (!tarea.trim()) return;
    setTareas([...tareas, tarea]);
    setTarea("");
  };

  const eliminar = (indice) => {
    const nuevasTareas = tareas.filter((_, index) => index !== indice);
    setTareas(nuevasTareas);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Proyecto Final: Lista de Tareas</h2>
      <input
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
        placeholder="Escribe una tarea..."
      />
      <button onClick={agregarTarea}>Agregar</button>
      
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tareas.map((item, index) => (
          <li key={index} style={{ marginBottom: '10px' }}>
            {item}{" "}
            <button onClick={() => eliminar(index)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;