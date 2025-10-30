import { useState } from "react";

export default function useCounter(initialValue) {
  const [count, setCount] = useState(initialValue || 0);

  const increment = () => setCount((old) => old + 1);
  const decrement = () => setCount((old) => old - 1);
  const reset = () => setCount(initialValue || 0);

  return {
    count,
    increment,
    decrement,
    reset,
    setCount,
  };
}
