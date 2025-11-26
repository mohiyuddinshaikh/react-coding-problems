import { useEffect, useState } from "react";

export default function Timer() {
  const [time, setTime] = useState(0);
  const [timerState, setTimerState] = useState("stop");

  console.log("time", time);

  useEffect(() => {
    let timer = null;

    if (timerState === "resume") {
      timer = setInterval(() => {
        setTime((prev) => {
          if (prev >= 60) {
            clearInterval(timer);
            return 0;
          } else {
            return prev + 1;
          }
        });
      }, 1000);
    }
    return () => {
      clearInterval(timer);
    };
  }, [timerState]);

  const startTest = () => {
    setTimerState("resume");
  };

  const pauseResumeTest = () => {
    if (timerState === "resume") {
      setTimerState("pause");
    } else if (timerState === "pause") {
      setTimerState("resume");
    }
  };

  const resetTest = () => {
    setTimerState("stop");
    setTime(0);
  };

  return (
    <div>
      {time}
      <div>
        <button
          onClick={startTest}
          disabled={timerState === "pause" || timerState === "resume"}
        >
          Start
        </button>
        <button onClick={pauseResumeTest}>
          {timerState === "pause" ? "Resume" : "Pause"}
        </button>
        <button onClick={resetTest}>Reset</button>
      </div>
    </div>
  );
}
