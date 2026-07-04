import React, { useState } from 'react';

function Contador() {
  const [contador, setContador] = useState(0);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Taller 1: Contador</h2>
      <h1 style={{ color: contador > 0 ? "green" : contador < 0 ? "red" : "black" }}>
        {contador}
      </h1>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={() => setContador(contador + 1)}>+</button>
        <button onClick={() => setContador(contador - 1)}>-</button>
        <button onClick={() => setContador(contador + 10)}>+10</button>
        <button onClick={() => setContador(0)}>Reset</button>
      </div>
    </div>
  );
}

export default Contador;