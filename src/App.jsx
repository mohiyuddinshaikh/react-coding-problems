import "./App.css";
import useCounter from "./hooks/useCounter";

function App() {
  const { count, increment, decrement, reset, setCount } = useCounter(11);

  return (
    <div className="flex flex-col gap-2">
      Use Counter
      <div>
        <p>Counter: {count}</p>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;
