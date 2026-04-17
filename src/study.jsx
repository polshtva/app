import { useEffect, useState } from "react";

function Study() {
  const [orange, setOrange] = useState(0);
  const [apple, setApple] = useState(0);

  // useEffect без массива завистимотстей
  //   useEffect(() => {
  //     console.log("useEffect сработал");
  //   });

  // с пустым массивом
  //   useEffect(() => {
  //     console.log("useEffect сработал");
  //   }, []);

  useEffect(() => {
    console.log("useEffect сработал");
  }, [apple]);

  return (
    <div>
      <div>
        <p>Кол-во апельсинов: {orange}</p>
        <button onClick={() => setOrange((prev) => prev + 1)}>+</button>
      </div>
      <hr />
      <div>
        <p>Кол-во яблок: {apple}</p>
        <button onClick={() => setApple((prev) => prev + 1)}>+</button>
      </div>
    </div>
  );
}

export default Study;
