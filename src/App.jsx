import "./App.css";
import useBoolean from "./hooks/useBoolean";

function App() {
  const { value, setTrue, setFalse } = useBoolean();

  console.log("value", value);
  return (
    <div className="flex flex-col gap-2">
      Use Boolean Hook
      <button onClick={setTrue}>set true</button>
      <button onClick={setFalse}>set false</button>
    </div>
  );
}

export default App;
