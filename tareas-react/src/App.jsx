import React from 'react';
import Contador from './components/Contador';
import Calculadora from './components/Calculadora';
import Formulario from './components/Formulario';
import TodoList from './components/TodoList';

function App() {
  return (
    <div className="contenedor-principal">
      <h1>Entregables de la Clase 3</h1>
      <hr />
      
      <section>
        <Contador />
      </section>
      <hr />

      <section>
        <Calculadora />
      </section>
      <hr />

      <section>
        <Formulario />
      </section>
      <hr />

      <section>
        <TodoList />
      </section>

    </div>
  );
}

export default App;