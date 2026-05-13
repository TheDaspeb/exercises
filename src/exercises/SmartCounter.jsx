import { useState } from "react";

export default function SmartCounter() {
  const [count, setCount] = useState(0);

  const incrementar = () => {
    setCount(count + 1);
  };

  const disminuir = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reiniciar = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>Contador: {count}</h1>

      <button onClick={incrementar}>Incrementar</button>
      <button onClick={disminuir}>Disminuir</button>
      <button onClick={reiniciar}>Reiniciar</button>

      {count >= 10 && <p>Has llegado al límite recomendado</p>}
    </div>
  );
} 