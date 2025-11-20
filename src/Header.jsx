import { useContext } from "react";
import { CounterContext } from "./CounterContext";

export default function Header() {
  const { count } = useContext(CounterContext);

  return (
    <header>
      <h1>Contador actual: {count}</h1>
    </header>
  );
}