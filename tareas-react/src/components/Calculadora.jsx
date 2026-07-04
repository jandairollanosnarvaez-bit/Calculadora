import React, { useState } from 'react';

function Calculadora() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [resultado, setResultado] = useState(0);

  const limpiar = () => {
    setN1("");
    setN2("");
    setResultado(0);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Taller 2: Calculadora Básica</h2>
      <input type="number" value={n1} onChange={(e) => setN1(e.target.value)} placeholder="Número 1" />
      <input type="number" value={n2} onChange={(e) => setN2(e.target.value)} placeholder="Número 2" />
      
      <br /><br />
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => setResultado(Number(n1) + Number(n2))}>Sumar</button>
        <button onClick={() => setResultado(Number(n1) - Number(n2))}>Restar</button>
        <button onClick={() => setResultado(Number(n1) * Number(n2))}>Multiplicar</button>
        <button onClick={() => setResultado(Number(n2) !== 0 ? Number(n1) / Number(n2) : "Error (Div entre 0)")}>Dividir</button>
        <button onClick={limpiar}>Limpiar</button>
      </div>

      <h3>Resultado: {resultado}</h3>
    </div>
  );
}

export default Calculadora;