import { useState } from "react";
import { CounterContext } from "./CounterContext";
import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      <Header />
      <Content />
      <Footer />
    </CounterContext.Provider>
  );
}
