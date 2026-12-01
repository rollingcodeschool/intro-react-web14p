import { useState } from "react";

const CounterApp = () => {
  // const numeros=[23,()=>console.log('hola')]
  //     const [cosita, cosita2]=numeros
  const [count, setCount] = useState(0);

  //   let count = 0;

  const increment = () => {
    if (count < 20) {
      setCount(count + 1);
    }
  };

  const decrement = () => setCount(count - 1);
  return (
    <div style={{ marginTop: "30px" }}>
      <span style={{ fontSize: "50px" }}>{count}</span>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button className="btn btn-counter" onClick={decrement}>
          -1
        </button>
        <button className="btn btn-counter" onClick={increment}>
          +1
        </button>
      </div>
    </div>
  );
};

export default CounterApp;
