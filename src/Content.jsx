import { useContext } from "react";
import { CounterContext } from "./CounterContext";

export default function Content() {
  const { setCount } = useContext(CounterContext);

  return (
    <main>
      <button onClick={() => setCount(prev => prev + 1)}>Incrementar</button>
    </main>
  );
}