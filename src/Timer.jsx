import React, { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center", fontFamily: "Arial" }}>
      <h3>Простой таймер</h3>
      <div style={{ fontSize: "36px", margin: "20px 0" }}>{seconds} сек.</div>
      <div>
        <button
          onClick={isRunning ? pause : start}
          style={{ margin: "0 5px", padding: "10px 20px" }}
        >
          {isRunning ? "Пауза" : "Старт"}
        </button>
        <button
          onClick={reset}
          style={{ margin: "0 5px", padding: "10px 20px" }}
        >
          Сброс
        </button>
      </div>
    </div>
  );
}

export default Timer;
