import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(5);
  const [isDecreasing, setIsDecreasing] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (isDecreasing) {
          if (prev === 0) {
            alert("Test");
            setIsDecreasing(false);
            return prev + 1;
          }
          return prev - 1;
        } else {
          if (prev === 5) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        }
      });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [isDecreasing]);

  return (
    <div className="flex flex-col gap-2">Solution goes here : {count}</div>
  );
}

export default App;
